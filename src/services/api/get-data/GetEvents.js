import axios from "axios";

const BASE_URL = import.meta.env.VITE_MOCK_API;

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
  headers: { "Content-Type": undefined },
});

export const getEvents = async () => {
  const response = await api.get("/events");

  return response.data;
};

export const getEventsDetails = async (id) => {
  const response = await api.get(`/events/${id}`);

  return response.data;
};

// event's registers
export const getRegistrations = async (eventId) => {
  const response = await api.get(`/registrations?eventId=${eventId}`);

  return response.data;
};

export const getCheckRegistrations = async (eventId, userId) => {
  const response = await api.get(
    `/registrations?eventId=${eventId}&userId=${userId}`,
  );

  return response.data;
};

// my events
export const getMyRegistrations = async (userId) => {
  const { data: response } = await api.get(
    `/registrations?userId=${userId}&isRegistered=true`,
  );

  const events = await Promise.all(
    response.map(async (registrations) => {
      const { data } = await api.get(`/events/${registrations.eventId}`);

      const eventsWithRegisterId = {data: data, registrationsId: registrations.id}

      return eventsWithRegisterId;
    }),
  );

  return events;
};
