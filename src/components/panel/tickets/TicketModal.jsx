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
import { useTranslation } from "react-i18next";

const TicketModal = (props) => {

  const { t, i18n } = useTranslation()

  const { isOpen, toggle, loading } = props;

  const scopeRef = useRef(null);

  const defaultValues = { problem: "", describe: "" };

  const buildingSchema = yup.object().shape({
    problem: yup.string().trim().required(t("panelTickets.problem.required")),
    describe: yup.string().trim().required(t("panelTickets.describe.required")),
  });

  const queryClient = useQueryClient();

  const createTicket = useMutation({
    mutationFn: createBase,
    onSuccess: () => {
      (queryClient.invalidateQueries({ queryKey: ["tickets"] }),
        toast.success(t("panelTickets.toast.success2")),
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
    <div className="bootstrap-scope" ref={scopeRef} dir={i18n.dir()}>
      <Modal
        isOpen={isOpen}
        toggle={toggle}
        centered
        container={() => scopeRef.current}
      >
        <ModalHeader toggle={toggle}>
          {t("panelTickets.modal.textHeader1")}
        </ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSubmit(handleOnSubmit)}>
            <div className="mb-1">
              <Label className="form-label" for="ticket-problem">
                {t("panelTickets.modal.text2")}
              </Label>
              <Controller
                name="problem"
                control={control}
                render={({ field }) => (
                  <Input
                    id="ticket-problem"
                    placeholder={t("panelTickets.modal.placeholder1")}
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
                {t("panelTickets.modal.text3")}
              </Label>
              <Controller
                name="describe"
                control={control}
                render={({ field }) => (
                  <Input
                    id="ticket-describe"
                    type="textarea"
                    placeholder={t("panelTickets.modal.placeholder2")}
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
                {t("panelTickets.modal.text")}
              </Button>
              <Button
                type="button"
                color="secondary"
                outline
                onClick={toggle}
                disabled={loading}
              >
                {t("panelTickets.textBack")}
              </Button>
            </div>
          </Form>
        </ModalBody>
      </Modal>
    </div>
  );
};

export { TicketModal };
