// ** React Imports
// import ReactDOM from "react-dom";
import { useState, useEffect, useRef } from "react";

// ** Custom Components

// ** Third Party Components
import classnames from "classnames";
import { MessageSquare, Send, Check, UserPlus } from "react-feather";

// ** Reactstrap Imports
import {
  Form,
  Input,
  Button,
  InputGroup,
  Spinner,
  ListGroup,
  ListGroupItem,
} from "reactstrap";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getAutoComplete } from "../../../../services/api/get-data/GetTicket";
import { patchSeenMessage } from "../../../../services/api/patch-data/PatchTickets";
import { postSendMessageUser } from "../../../../services/api/post-data/PostTickets";
import { useTranslation } from "react-i18next";
// import Avatar from "../../../common/avatar";

const ChatLog = (props) => {

  const { t, i18n } = useTranslation()

  // ** Props & Store
  const { ticketData } = props;
  const ticketMessages = ticketData?.ticketMessages || [];

  const queryClient = useQueryClient();

  // ** Refs & Dispatch
  const chatArea = useRef(null);

  // ** State
  const [msg, setMsg] = useState("");

  const autoComplete = useQuery({
    queryKey: ["autoComplete", msg],
    queryFn: () => getAutoComplete(msg.trim().split(/\s+/).pop()),
    enabled: msg.trim().split(/\s+/).pop().length > 0,
  });
  const autoCompleteData = autoComplete?.data?.data;

  // ** Scroll to chat bottom
  const scrollToBottom = () => {
    const chatContainer = chatArea.current;

    if (chatContainer) {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  };

  // ** If user chat is not empty scrollToBottom
  useEffect(() => {
    const selectedUserLen = Object.keys(ticketMessages).length;

    if (selectedUserLen) {
      scrollToBottom();
    }
  }, [ticketMessages]);

  const seenMessage = useMutation({
    mutationFn: patchSeenMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
    retry: false,
  });

  useEffect(() => {
    ticketMessages?.forEach((msg) => {
      if (msg.IsSeen === false && msg.isSupport === false) {
        seenMessage.mutate(msg.id);
      }
    });
  }, [ticketMessages]);

  // ** Formats chat data based on sender
  const formattedChatData = () => {
    const chatLog = ticketMessages || [];

    const formattedChatLog = [];

    let msgGroup = null;

    chatLog.forEach((msg) => {
      if (msgGroup?.isSupport === msg.isSupport) {
        msgGroup.messages.push({
          msg: msg.text,
          time: msg.insertDate,
        });
      } else {
        if (msgGroup) formattedChatLog.push(msgGroup);

        msgGroup = {
          isSupport: msg.isSupport,
          userId: msg.userId,
          IsSeen: msg.IsSeen,
          messages: [
            {
              msg: msg.text,
              time: msg.insertDate,
            },
          ],
        };
      }
    });

    if (msgGroup) formattedChatLog.push(msgGroup);

    return formattedChatLog;
  };

  // handle date and time
  const getDate = (date) =>
    new Date(date).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      numberingSystem: "latn",
    });

  const getTime = (date) =>
    new Date(date).toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      numberingSystem: "latn",
    });

  // ** Renders user chat
  const renderChats = () => {
    return formattedChatData().map((item, index) => {
      return (
        <div
          key={index}
          className={classnames("chat", {
            "chat-left": item.isSupport,
          })}
        >
          <div className="chat-body">
            {item.messages.map((chat) => (
              <div key={chat.msg} className="chat-content">
                <p style={{ marginBottom: "2px" }}>{chat.msg}</p>
                <div className="d-flex justify-content-between">
                  <div className="d-block">
                    <div>{ticketData && getDate(chat.time)}</div>
                    <div>{ticketData && getTime(chat.time)}</div>
                  </div>
                  {!item.isSupport && (
                    <div className="d-flex align-items-end">
                      <Check size={18} style={{ marginRight: "-10px" }} />
                      {item.IsSeen && (
                        <Check size={18} style={{ marginRight: "-10px" }} />
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    });
  };

  const sendMessageSupporter = useMutation({
    mutationFn: postSendMessageUser,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ticketDetails"],
      });
    },
    onError: (error) => toast.error(error),
  });

  // ** Sends New Msg
  const handleSendMsg = (e) => {
    e.preventDefault();
    if (msg.trim().length) {
      sendMessageSupporter.mutate({ text: msg, ticketId: ticketData.id });
      setMsg("");
    }
  };

  return (
    <div className="chat-app-window" style={{ marginTop: "30px" }} dir={i18n.dir()}>
      {ticketMessages && (
        <div className={classnames("active-chat d-flex flex-column")}>
          <div className="chat-navbar">
            <header className="chat-header">
              <div className="d-flex align-items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                  <UserPlus size={28} color="#fff" />
                </div>
                <h6 className="mb-0">{t("panelTickets.text2")}</h6>
              </div>
            </header>
          </div>

          <div
            ref={chatArea}
            className="user-chats"
            // options={{ wheelPropagation: false }}
          >
            <div className="d-flex flex-column justify-content-center align-items-center h-fit w-fit m-auto p-3 bg-[#9999997a] rounded-lg shadow">
              <div className=" mb-1">
                <h4 className="start-chat-text">{ticketData?.problem}</h4>
              </div>
              <h4 className="start-chat-text">{ticketData?.describe}</h4>
            </div>
            {ticketMessages.length > 0 ? (
              <div className="chats">{renderChats()}</div>
            ) : (
              <div className="start-chat-area d-flex flex-column justify-content-center align-items-center h-100">
                <div className="start-chat-icon mb-1">
                  <MessageSquare style={{ height: "100px", width: "100px" }} />
                </div>
                <h4 className="start-chat-text text-large-3">{t("panelTickets.text3")}</h4>
              </div>
            )}
          </div>

          <Form className="chat-app-form" onSubmit={(e) => handleSendMsg(e)}>
            <InputGroup className="input-group-merge me-1 form-send-message">
              {
                <Input
                  value={msg}
                  disabled={ticketData?.isDone}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder={
                    ticketData?.isDone
                      ? t("panelTickets.input.text1")
                      : t("panelTickets.input.text2")
                  }
                />
              }
              {autoCompleteData?.length > 0 && (
                <ListGroup className="position-absolute bottom-100 w-100 mb-1 shadow">
                  {autoCompleteData.map((item, index) => (
                    <ListGroupItem
                      key={index}
                      tag="button"
                      type="button"
                      action
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        const words = msg.split(" ");
                        words[words.length - 1] = item.text;
                        setMsg(words.join(" ") + " ");
                      }}
                    >
                      {item.text}
                    </ListGroupItem>
                  ))}
                </ListGroup>
              )}
            </InputGroup>
            
              <Button
                disabled={sendMessageSupporter?.isPending || ticketData?.isDone}
                className="send"
                color="primary"
              >
                {!sendMessageSupporter?.isPending ? (
                  <Send size={18} />
                ) : (
                  <Spinner size={18} />
                )}
              </Button>
            
          </Form>
        </div>
      )}
    </div>
  );
};

export default ChatLog;
