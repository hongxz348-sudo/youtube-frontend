import { useCallback, useEffect, useState } from "react";
import subscriptionService from "@/services/public/subscriptionService";

function getSubscribed(data) {
  if (typeof data === "boolean") return data;
  return Boolean(data?.subscribed ?? data?.isSubscribed);
}

export default function useSubscription(channelId, enabled) {
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadStatus = useCallback(async () => {
    if (!channelId || !enabled) {
      setSubscribed(false);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      const data = await subscriptionService.getStatus(channelId);
      setSubscribed(getSubscribed(data));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to load subscription status."
      );
    } finally {
      setLoading(false);
    }
  }, [channelId, enabled]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadStatus();
  }, [loadStatus]);

  const toggleSubscription = async () => {
    if (!channelId) return;

    try {
      setLoading(true);
      setError("");

      if (subscribed) {
        await subscriptionService.unsubscribe(channelId);
        setSubscribed(false);
      } else {
        await subscriptionService.subscribe(channelId);
        setSubscribed(true);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to update subscription."
      );
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { subscribed, loading, error, toggleSubscription };
}
