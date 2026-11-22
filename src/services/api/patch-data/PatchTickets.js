import instance from "../../interceptor";

export const patchCloseTicketUser = ticketId => instance.patch(`/ticket/acceptTicket/${ticketId}`)

export const patchSeenMessage = messageId => instance.patch(`/message/seen/${messageId}`)