import {
  Loader2,
  Search,
  Users,
  X,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import DateTimePicker from "@/components/ui/date-time-picker";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useDashboardSubscriptions from "@/hooks/dashboard/useDashboardSubscriptions";
import Pagination from "@/pages/dashboard/Pagination";
import formatDate from "@/utils/formatDate";

function getProfileUrl(subscription) {
  const path =
    subscription.subscriberProfileUrl ??
    subscription.channelProfileUrl ??
    subscription.profileUrl ??
    subscription.userProfileUrl;

  if (path) {
    return /^https?:\/\//i.test(path)
      ? path
      : `${import.meta.env.VITE_API_URL}${path}`;
  }

  const channelId =
    subscription.subscriberId ?? subscription.channelId;
  if (!channelId) return undefined;

  return `${import.meta.env.VITE_API_URL}/users/${channelId}/profile`;
}

export default function SubscriptionsManagement() {
  const {
    subscriptions,
    search,
    fromDate,
    toDate,
    page,
    pageSize,
    totalPages,
    totalElements,
    loading,
    error,
    setSearch,
    setFromDate,
    setToDate,
    setPageSize,
    setPage,
    clearFilters,
  } = useDashboardSubscriptions();

  const hasFilters = Boolean(search || fromDate || toDate);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div>
        <p className="text-sm font-medium text-[#204BFE]">Dashboard</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Subscriptions
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Search and filter the users following your channel.
        </p>
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
        <div className="border-b border-line px-5 py-4 sm:px-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
            <div className="relative sm:col-span-2 lg:col-span-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search following users..."
                className="pl-9 pr-9"
                aria-label="Search following users"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-soft hover:bg-surface-strong hover:text-ink"
                  aria-label="Clear search"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            <DateTimePicker
              value={fromDate}
              onChange={setFromDate}
              label="From date and time"
              placeholder="From date"
            />

            <DateTimePicker
              value={toDate}
              onChange={setToDate}
              label="To date and time"
              placeholder="To date"
            />

            <Select
              value={String(pageSize)}
              onValueChange={setPageSize}
            >
              <SelectTrigger className="h-10 w-full rounded-lg sm:w-32">
                <SelectValue placeholder="Per page" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10 per page</SelectItem>
                <SelectItem value="20">20 per page</SelectItem>
                <SelectItem value="50">50 per page</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-ink-soft">
              {loading
                ? "Loading subscriptions..."
                : `${totalElements} ${
                    totalElements === 1 ? "subscription" : "subscriptions"
                  }`}
            </p>
            {hasFilters && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearFilters}
              >
                <X />
                Clear filters
              </Button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-16 text-sm text-ink-soft">
            <Loader2 className="size-5 animate-spin" />
            Loading subscriptions...
          </div>
        ) : error ? (
          <p className="m-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </p>
        ) : subscriptions.length > 0 ? (
          <div className="divide-y divide-line">
            {subscriptions.map((subscription, index) => {
              const username =
                subscription.subscriberUsername ||
                subscription.channelUsername ||
                "Unknown user";
              const profileUrl = getProfileUrl(subscription);

              return (
                <article
                  key={`${subscription.id}-${index}`}
                  className="flex items-center gap-4 p-4 sm:px-6"
                >
                  <Avatar className="size-11 shrink-0 ring-1 ring-line">
                    <AvatarImage
                      src={profileUrl}
                      alt={username}
                    />
                    <AvatarFallback>
                      {username.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-ink">
                      {username}
                    </p>
                    {(subscription.subscriberEmail ||
                      subscription.channelEmail) && (
                      <p className="mt-1 truncate text-sm text-ink-soft">
                        {subscription.subscriberEmail ||
                          subscription.channelEmail}
                      </p>
                    )}
                    {subscription.createdAt && (
                      <p className="mt-1 text-xs text-ink-soft">
                        Followed {formatDate(subscription.createdAt)}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-surface-strong text-ink-soft">
              <Users className="size-6" />
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              No subscriptions match your filters.
            </p>
          </div>
        )}

        <Pagination
          currentPage={page + 1}
          totalPages={totalPages}
          onPageChange={(nextPage) => setPage(nextPage - 1)}
        />
      </section>
    </div>
  );
}
