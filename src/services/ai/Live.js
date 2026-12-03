import axios from "axios";
import { getItem } from "../../hooks/local-storage";

const API_URL = "http://localhost:3000";

export const createLiveSession = async ({
  messageHistory,
  currentPage,
  currentPageData,
  userProfileInfo,
}) => {
  const { data } = await axios.post(`${API_URL}/api/live/session`, {
    messageHistory,
    currentPage,
    currentPageData,
    userProfileInfo,
    isAuthenticated: !!getItem("token"),
  });

  return data;
};

export const updateLiveContext = async ({
  messageHistory,
  currentPage,
  currentPageData,
  userProfileInfo,
  isAuthenticated
}) => {
  const { data } = await axios.post(`${API_URL}/api/live/context`, {
    messageHistory,
    currentPage,
    currentPageData,
    userProfileInfo,
    isAuthenticated
  });

  return data
};
