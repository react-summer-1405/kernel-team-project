// ** React Imports
import { useEffect, useRef } from "react";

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
} from "reactstrap";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createBase } from "../../../services/api/post-data/PostTickets";
import "../../../assets/bootstrap-scoped.css";

const TicketModal = (props) => {
  const { isOpen, toggle, loading } = props;

  const scopeRef = useRef(null);

  const defaultValues = { problem: "", describe: "" };

  const buildingSchema = yup.object().shape({
    problem: yup.string().trim().required("عنوان مشکل الزامی است"),
    describe: yup.string().trim().required("توضیحات الزامی است"),
  });

  const queryClient = useQueryClient();

  const createTicket = useMutation({
    mutationFn: createBase,
    onSuccess: () => {
      (queryClient.invalidateQueries({ queryKey: ["tickets"] }),
        toast.success("بیس جدید با موفقیت ساخته شد"),
        toggle());
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleOnSubmit = (values) => {
    createTicket.mutate({
      ...values,
    });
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
        <ModalHeader toggle={toggle}>
          افزودن بیس
        </ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSubmit(handleOnSubmit)}>
            <div className="mb-1">
              <Label className="form-label" for="ticket-problem">
                عنوان مشکل
              </Label>
              <Controller
                name="problem"
                control={control}
                render={({ field }) => (
                  <Input
                    id="ticket-problem"
                    placeholder="عنوان مشکل را وارد کنید"
                    invalid={!!errors.problem}
                    {...field}
                  />
                )}
              />
              {errors.problem && (
                <FormFeedback>{errors.problem.message}</FormFeedback>
              )}
            </div>

            <div className="mb-3">
              <Label className="form-label" for="ticket-describe">
                توضیحات
              </Label>
              <Controller
                name="describe"
                control={control}
                render={({ field }) => (
                  <Input
                    id="ticket-describe"
                    type="textarea"
                    placeholder="توضیحات را وارد کنید"
                    invalid={!!errors.describe}
                    {...field}
                    className="max-h-50 min-h-15"
                  />
                )}
              />
              {errors.describe && (
                <FormFeedback>{errors.describe.message}</FormFeedback>
              )}
            </div>

            <div className="d-flex justify-content-between">
              <Button
                type="submit"
                color="primary"
                disabled={loading || createTicket.isPending}
              >
                {(loading || createTicket.isPending) && (
                  <Spinner size="sm" className="me-50" />
                )}
                ایجاد کردن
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

export { TicketModal };
