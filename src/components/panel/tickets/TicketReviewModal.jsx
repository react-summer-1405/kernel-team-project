// ** React Imports
import { useEffect, useRef, useState } from "react";
import ReactAwesomeStars from "react-awesome-stars-rating";
// ** Third Party
import * as yup from "yup";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  Label,
  Input,
  Button,
  FormFeedback,
  Spinner,
  Row,
  Col,
} from "reactstrap";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { postAddOverviewOfAnExistTicket } from "../../../services/api/post-data/PostTickets";
import "../../../assets/bootstrap-scoped.css";

const TicketReviewModal = (props) => {
  const { isOpen, toggle, loading , ticketId , setTicketId } = props;

  const scopeRef = useRef(null);

  const [solvedStatus, setSolvedStatus] = useState(false);
  const [ticketRate, setTicketRate] = useState(0);

  const defaultValues = { overview: "" };

  const buildingSchema = yup.object().shape({
    overview: yup.string().trim().required("وارد کردن متن بازخورد الزامی است"),
  });

  const queryClient = useQueryClient();

  const addOverview = useMutation({
    mutationFn: postAddOverviewOfAnExistTicket,
    onSuccess: () => {
      (queryClient.invalidateQueries({ queryKey: ["tickets"] }),
        toast.success("نظر شما ثبت شد"),
        toggle());
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleOnSubmit = (values) => {
    if (solvedStatus || ticketRate) {
      addOverview.mutate({
      ...values,
      solved: solvedStatus,
      rate: ticketRate,
      ticketId: ticketId,
    });
    }else {
      toast.error("لطفا همه فیلد ها را پر کنید")
    }
  };

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues, resolver: yupResolver(buildingSchema) });

  useEffect(() => {
    if (!isOpen) {
      reset(defaultValues);
      setTicketId("")
      setSolvedStatus(false)
      setTicketRate(0)
    }
  }, [isOpen, reset]);

  return (
    <div className="bootstrap-scope" ref={scopeRef}>
      <Modal
        isOpen={isOpen}
        toggle={toggle}
        centered
        container={() => scopeRef.current}
      >
        <ModalHeader toggle={toggle}>افزودن نظر</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSubmit(handleOnSubmit)}>
            <div className="mb-1">
              <Label className="form-label" for="ticket-overview">
                نظر
              </Label>
              <Controller
                name="overview"
                control={control}
                render={({ field }) => (
                  <Input
                    id="ticket-overview"
                    type="textarea"
                    placeholder="نظر خود را وارد کنید"
                    invalid={!!errors.overview}
                    {...field}
                    className="max-h-50 min-h-15"
                  />
                )}
              />
              {errors.overview && (
                <FormFeedback>{errors.overview.message}</FormFeedback>
              )}
            </div>

            <Row>
              <Col lg="6" md="12">
                <div className="flex gap-2 form-switch w-14 my-3">
                  <Input
                    disabled={addOverview.isPending}
                    id="customSwitch"
                    type="switch"
                    className="me-1"
                    checked={solvedStatus}
                    name="solvedStatus"
                    onChange={() => setSolvedStatus(!solvedStatus)}
                  />
                  <Label
                    className="form-label text-nowrap mr-14"
                    for="customSwitch"
                  >
                    آیا مشکلتان حل شد؟
                  </Label>
                </div>
              </Col>

              <Col lg="6" md="12">
                <div dir="rtl" className="flex items-center gap-2 my-3">
                  <div className="flex flex-row items-center gap-1">
                    <ReactAwesomeStars
                      disabled={addOverview.isPending}
                      count={5}
                      value={ticketRate}
                      onChange={(value) => setTicketRate(value)}
                      size={24}
                      isHalf={true}
                      emptyIcon={<i className="far fa-star"></i>}
                      halfIcon={<i className="fa fa-star-half-alt"></i>}
                      filledIcon={<i className="fa fa-star"></i>}
                      activeColor="#ffd700"
                    />
                  </div>
                  <span className="text-nowrap">امتیاز بدید</span>
                </div>
              </Col>
            </Row>

            <div className="d-flex justify-content-between">
              <Button
                type="submit"
                color="primary"
                disabled={loading || addOverview.isPending}
              >
                {(loading || addOverview.isPending) && (
                  <Spinner size="sm" className="me-50" />
                )}
                ثبت بازخورد
              </Button>
              <Button
                type="button"
                color="secondary"
                outline
                onClick={toggle}
                disabled={loading}
              >
                انصراف
              </Button>
            </div>
          </Form>
        </ModalBody>
      </Modal>
    </div>
  );
};

export { TicketReviewModal };
