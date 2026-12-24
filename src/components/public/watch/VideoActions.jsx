import { useNavigate } from "react-router-dom";
import { Loader2, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useAuthContext } from "@/contexts/AuthContext";
import useSubscription from "@/hooks/public/useSubscription";
import useVideoLike from "@/hooks/public/useVideoLike";

function getErrorMessage(error, fallback) {
  return (
    error.response?.data?.message ||
    error.response?.data ||
    fallback
  );
}

export default function VideoActions({
  videoId,
  channelId,
  likeCount = 0,
}) {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const authenticated = Boolean(user);
  const currentUserId = user?.id ?? user?.userId;
  const ownChannel =
    currentUserId != null &&
    channelId != null &&
    String(currentUserId) === String(channelId);

  const {
    subscribed,
    loading: subscriptionLoading,
    error: subscriptionError,
    toggleSubscription,
  } = useSubscription(channelId, authenticated && !ownChannel);

  const {
    liked,
    likeCount: currentLikeCount,
    loading: likeLoading,
    error: likeError,
    toggleLike,
  } = useVideoLike(videoId, authenticated, likeCount);

  const handleSubscription = async () => {
    if (!authenticated) {
      navigate("/login");
      return;
    }

    try {
      await toggleSubscription();
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to update subscription."));
    }
  };

  const handleLike = async () => {
    if (!authenticated) {
      navigate("/login");
      return;
    }

    try {
      await toggleLike();
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to update like."));
    }
  };

  return (
    <div className="mt-4 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {!ownChannel && (
          <Button
            type="button"
            variant={subscribed ? "secondary" : "chipActive"}
            size="sm"
            disabled={!channelId || subscriptionLoading}
            onClick={handleSubscription}
            className="rounded-full"
          >
            {subscriptionLoading && (
              <Loader2 className="animate-spin" aria-hidden="true" />
            )}
            {subscribed ? "Subscribed" : "Subscribe"}
          </Button>
        )}

        <Button
          type="button"
          variant={liked ? "chipActive" : "secondary"}
          size="sm"
          disabled={likeLoading}
          onClick={handleLike}
          className="rounded-full"
        >
          {likeLoading ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <ThumbsUp
              fill={liked ? "currentColor" : "none"}
              aria-hidden="true"
            />
          )}
          {currentLikeCount.toLocaleString()}
        </Button>
      </div>

      {(subscriptionError || likeError) && (
        <p className="text-xs text-red-500">
          {subscriptionError || likeError}
        </p>
      )}
    </div>
  );
}
