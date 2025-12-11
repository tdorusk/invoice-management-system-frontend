"use client";

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Field, FieldLabel, FieldError } from "@/src/components/ui/field";
import { User, Lock, Mail, Phone, Building, MapPin } from "lucide-react";
import axiosInstance from "@/src/lib/axios";
import toast from "react-hot-toast";
import { ProfileFormSchema, ChangePasswordSchema, ProfileFormData, ChangePasswordData } from "@/src/app/auth/form/profile";
import { User as UserType } from "@/src/types";

const ProfilePage = () => {
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);
  const [isLoadingPassword, setIsLoadingPassword] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const profileForm = useForm<ProfileFormData>({
    defaultValues: {
      name: "",
      email: "",
      phoneNumber: "",
      address: "",
      city: "",
      country: "",
      companyName: "",
    },
    resolver: zodResolver(ProfileFormSchema),
  });

  const passwordForm = useForm<ChangePasswordData>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    resolver: zodResolver(ChangePasswordSchema),
  });

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = () => {
    const userData = localStorage.getItem("user");
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      setImagePreview(parsedUser.profilePicture || null);
      profileForm.reset({
        name: parsedUser.name || "",
        email: parsedUser.email || "",
        phoneNumber: parsedUser.phoneNumber || "",
        address: parsedUser.address || "",
        city: parsedUser.city || "",
        country: parsedUser.country || "",
        companyName: parsedUser.companyName || "",
      });
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file max 5MB
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB");
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error("Please select an image file");
        return;
      }

      setSelectedImage(file);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onProfileSubmit = async (data: ProfileFormData) => {
    setIsLoadingProfile(true);
    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      if (data.phoneNumber) formData.append("phoneNumber", data.phoneNumber);
      if (data.address) formData.append("address", data.address);
      if (data.city) formData.append("city", data.city);
      if (data.country) formData.append("country", data.country);
      if (data.companyName) formData.append("companyName", data.companyName);

      // Add profile picture if selected
      if (selectedImage) {
        formData.append("profilePicture", selectedImage);
      }

      const response = await axiosInstance.put("/api/auth/profile", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Update localStorage with new user data
      let updatedUser = user;
      if (response.data.data) {
        updatedUser = response.data.data;
      } else if (response.data.user) {
        updatedUser = response.data.user;
      }

      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setImagePreview(updatedUser?.profilePicture || null);
      setSelectedImage(null);

      toast.success("Profile updated successfully");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const onPasswordSubmit = async (data: ChangePasswordData) => {
    setIsLoadingPassword(true);
    try {
      await axiosInstance.put("/api/auth/change-password", {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword, // Add confirmPassword field
      });

      toast.success("Password changed successfully");
      passwordForm.reset();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to change password");
    } finally {
      setIsLoadingPassword(false);
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <User className="h-8 w-8 text-teal-600" />
            Profile Settings
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Manage your account information and preferences
          </p>
        </div>

        {/* Profile Information */}
        <Card className="border-2 border-teal-100 hover:border-teal-200 transition-colors">
          <CardHeader className="border-b border-teal-50 bg-gradient-to-r from-teal-50/50 to-cyan-50/50">
            <CardTitle className="text-teal-700 flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile Information
            </CardTitle>
            <CardDescription>
              Update your personal information and company details
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
              {/* Profile Picture Upload */}
              <div className="flex flex-col items-center gap-4 pb-6 border-b border-gray-200">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-teal-100 shadow-lg">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center">
                        <User className="h-16 w-16 text-teal-600" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <label
                    htmlFor="profile-picture"
                    className="cursor-pointer px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white rounded-lg font-medium transition-all shadow-lg shadow-teal-500/30"
                  >
                    Choose Photo
                  </label>
                  <input
                    id="profile-picture"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <p className="text-xs text-gray-500">Max 5MB (JPG, PNG, GIF)</p>
                </div>
              </div>

              <Controller
                control={profileForm.control}
                name="name"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-slate-500" />
                        Full Name *
                      </div>
                    </FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      placeholder="Your full name"
                      disabled={isLoadingProfile}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                control={profileForm.control}
                name="email"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-slate-500" />
                        Email Address *
                      </div>
                    </FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      type="email"
                      placeholder="your.email@example.com"
                      disabled={isLoadingProfile}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                control={profileForm.control}
                name="phoneNumber"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-slate-500" />
                        Phone Number
                      </div>
                    </FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      placeholder="+62 812 3456 7890"
                      disabled={isLoadingProfile}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                control={profileForm.control}
                name="companyName"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                      <div className="flex items-center gap-2">
                        <Building className="h-4 w-4 text-slate-500" />
                        Company Name
                      </div>
                    </FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      placeholder="Your company name"
                      disabled={isLoadingProfile}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                control={profileForm.control}
                name="address"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-slate-500" />
                        Address
                      </div>
                    </FieldLabel>
                    <Textarea
                      {...field}
                      id={field.name}
                      placeholder="Your address"
                      disabled={isLoadingProfile}
                      rows={3}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Controller
                  control={profileForm.control}
                  name="city"
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-slate-500" />
                          City
                        </div>
                      </FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        placeholder="Your city"
                        disabled={isLoadingProfile}
                      />
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />

                <Controller
                  control={profileForm.control}
                  name="country"
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-slate-500" />
                          Country
                        </div>
                      </FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        placeholder="Your country"
                        disabled={isLoadingProfile}
                      />
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  type="submit"
                  disabled={isLoadingProfile}
                  className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg shadow-teal-500/30"
                >
                  {isLoadingProfile ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Saving...
                    </span>
                  ) : (
                    "Update Profile"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Change Password */}
        <Card className="border-2 border-teal-100 hover:border-teal-200 transition-colors">
          <CardHeader className="border-b border-teal-50 bg-gradient-to-r from-teal-50/50 to-cyan-50/50">
            <CardTitle className="text-teal-700 flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Change Password
            </CardTitle>
            <CardDescription>
              Update your password to keep your account secure
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
              <Controller
                control={passwordForm.control}
                name="currentPassword"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>Current Password *</FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      type="password"
                      placeholder="Enter current password"
                      disabled={isLoadingPassword}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                control={passwordForm.control}
                name="newPassword"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>New Password *</FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      type="password"
                      placeholder="Enter new password"
                      disabled={isLoadingPassword}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                control={passwordForm.control}
                name="confirmPassword"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>Confirm New Password *</FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      type="password"
                      placeholder="Confirm new password"
                      disabled={isLoadingPassword}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <div className="flex justify-end pt-4">
                <Button
                  type="submit"
                  disabled={isLoadingPassword}
                  className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg shadow-teal-500/30"
                >
                  {isLoadingPassword ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Changing...
                    </span>
                  ) : (
                    "Change Password"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Account Information */}
        {user && (
          <Card className="border-2 border-slate-200">
            <CardHeader className="border-b border-slate-100 bg-slate-50">
              <CardTitle className="text-slate-700">Account Information</CardTitle>
              <CardDescription>Your account details and status</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-slate-600">Account Status</span>
                  <span className="font-medium">
                    {user.isVerified ? (
                      <span className="text-green-600 flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-600 rounded-full" />
                        Verified
                      </span>
                    ) : (
                      <span className="text-amber-600 flex items-center gap-1">
                        <div className="w-2 h-2 bg-amber-600 rounded-full" />
                        Not Verified
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
