import { useEffect, useState } from "react";
import { Camera, UserRound } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthContext } from "@/contexts/AuthContext";
import useUser from "@/hooks/user/useUsers";


export default function EditProfile() {
  const { user , isLoading } = useAuthContext();
  const { loading, updateUser } = useUser();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");

  useEffect(() => {
    setUsername(user?.username || "");
    setEmail(user?.email || "");
  }, [user]);

  useEffect(() => {
    return () => {
      if (avatarPreview) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  const selectAvatar = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setProfile(file);
    setAvatarPreview(URL.createObjectURL(file));
    event.target.value = "";
  };

  const initials = username
    .split(" ")
    .filter(Boolean)
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const updateHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    const requestData = {
      username,
      email,
    };

    formData.append(
      "data",
      new Blob([JSON.stringify(requestData)], {
        type: "application/json",
      }),
    );

    
    if(profile){
      formData.append("profile", profile);
    }
    
    await updateUser(formData);
  };

  return (
    <main className="mx-auto w-full max-w-190 px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Update profile
        </h1>
      </div>

      <form
        onSubmit={updateHandler}
        className="rounded-2xl border border-line/70 bg-surface p-5 shadow-sm sm:p-7"
      >
        <div className="flex flex-col items-center border-b border-line pb-7 text-center">
          <div className="relative">
            <Avatar className="h-30 w-30 ring-1 ring-line shadow-sm">
              <AvatarImage
                src={avatarPreview || `${!isLoading&&(`${import.meta.env.VITE_API_URL}${user?.profileUrl}`)}`}
                alt={username || "Profile"}
              />
              <AvatarFallback className="bg-surface-strong text-2xl text-ink">
                {initials || <UserRound className="size-8" />}
              </AvatarFallback>
            </Avatar>

            <label
              htmlFor="avatar"
              className="absolute bottom-0 right-0 flex size-9 cursor-pointer items-center justify-center rounded-full border-2 border-surface bg-primary text-white shadow-sm transition-colors hover:bg-primary-hover"
              aria-label="Change profile image"
            >
              <Camera className="size-4" aria-hidden="true" />
            </label>
          </div>

          <input
            id="avatar"
            type="file"
            accept="image/jpeg,image/png"
            className="hidden"
            onChange={selectAvatar}
          />

          <p className="mt-4 text-sm font-medium text-ink">Profile image</p>
          <p className="mt-1 text-xs text-ink-soft">JPG or PNG ~ Max 5 MB</p>
        </div>

        <div className="space-y-5 pt-7">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-sm text-ink">
              Username
            </Label>
            <Input
              id="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              placeholder="Your username"
              className="h-11 rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm text-ink">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="you@example.com"
              className="h-11 rounded-lg"
            />
          </div>
        </div>

        <div className="mt-7 flex justify-end border-t border-line pt-5">
          <Button
            type="submit"
            variant="chipActive"
            className="rounded-lg"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </form>
    </main>
  );
}
