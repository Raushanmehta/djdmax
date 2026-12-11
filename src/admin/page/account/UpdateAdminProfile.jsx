import React, { useCallback, useEffect, useState } from "react"
import { useFormik } from "formik"
import * as Yup from "yup"
import { Camera, Loader2 } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { adminAPI } from "@/lib/api"
import { uploadToCloudinary } from "@/lib/uploadToCloudnary"
import { useAuth } from "@/context/AuthContext"

const validationSchema = Yup.object({
  name: Yup.string().trim().required("Full name is required"),
  email: Yup.string().trim().email("Enter a valid email").required("Email is required"),
  phoneNumber: Yup.string().max(30, "Phone number is too long"),
  bio: Yup.string().max(500, "Bio must be 500 characters or less"),
  address: Yup.string().max(500, "Address must be 500 characters or less"),
})

const UpdateAdminProfile = () => {
  const { admin, setAdmin } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState("")
  const [uploading, setUploading] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState("")

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: admin?.name || "",
      email: admin?.email || "",
      avatar: admin?.profile?.avatar || "",
      phoneNumber: admin?.profile?.phoneNumber || "",
      bio: admin?.profile?.bio || "",
      address: admin?.profile?.address || "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const response = await adminAPI.updateProfile({
          ...values,
          name: values.name.trim(),
          email: values.email.trim(),
        })
        setAdmin(response.data)
        toast.success("Profile updated successfully")
        navigate("/admin/account/profile")
      } catch (error) {
        toast.error(error.message || "Failed to update profile")
      } finally {
        setSubmitting(false)
      }
    },
  })

  const loadProfile = useCallback(async () => {
    setLoading(true)
    setLoadError("")
    try {
      const response = await adminAPI.getProfile()
      setAdmin(response.data)
    } catch (error) {
      const message = error.message || "Failed to load profile"
      setLoadError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }, [setAdmin])

  useEffect(() => {
    loadProfile()
  }, [loadProfile])

  useEffect(() => {
    if (!avatarPreview) return undefined
    return () => URL.revokeObjectURL(avatarPreview)
  }, [avatarPreview])

  const handleAvatarChange = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    event.target.value = ""

    if (!file.type.startsWith("image/")) {
      toast.error("Choose an image file")
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be 5 MB or smaller")
      return
    }

    const previewUrl = URL.createObjectURL(file)
    setAvatarPreview(previewUrl)
    setUploading(true)
    try {
      const avatar = await uploadToCloudinary(file, "djdmax/admin")
      if (!avatar) throw new Error("Image upload failed")
      formik.setFieldValue("avatar", avatar)
      toast.success("Avatar uploaded")
    } catch (error) {
      setAvatarPreview("")
      toast.error(error.message || "Failed to upload avatar")
    } finally {
      setUploading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="animate-spin text-orange-500" size={32} />
      </div>
    )
  }

  if (loadError) {
    return (
      <Card className="mx-auto max-w-3xl border border-gray-200 bg-white">
        <CardContent className="space-y-4 py-8 text-center">
          <p role="alert" className="text-sm text-red-600">{loadError}</p>
          <Button type="button" onClick={loadProfile} className="bg-orange-500 hover:bg-orange-600">
            Retry
          </Button>
        </CardContent>
      </Card>
    )
  }

  const field = (name, label, options = {}) => (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-gray-700">{label}</label>
      {options.multiline ? (
        <textarea
          id={name}
          name={name}
          rows={options.rows || 3}
          value={formik.values[name]}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="w-full rounded-md border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      ) : (
        <Input
          id={name}
          name={name}
          type={options.type || "text"}
          value={formik.values[name]}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
      )}
      {formik.touched[name] && formik.errors[name] && (
        <p className="mt-1 text-sm text-red-500">{formik.errors[name]}</p>
      )}
    </div>
  )
  const initials = formik.values.name.trim().split(/\s+/).filter(Boolean).map((part) => part[0]).join("").toUpperCase() || "A"
  const removeAvatar = () => {
    setAvatarPreview("")
    formik.setFieldValue("avatar", "")
  }

  return (
    <div className="mx-auto  space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Update Profile</h2>
        <p className="mt-1 text-sm text-gray-500">Update your photo and personal information.</p>
      </div>

      <Card className="border border-gray-200 bg-white">
        <CardHeader>
          <h3 className="font-semibold">Profile photo</h3>
        </CardHeader>
        <CardContent className="flex items-center gap-5">
          {avatarPreview || formik.values.avatar ? (
            <img
              src={avatarPreview || formik.values.avatar}
              alt="Admin avatar preview"
              className="h-20 w-20 rounded-full border border-gray-200 object-cover"
            />
          ) : (
            <Avatar className="h-20 w-20 border border-gray-200">
              <AvatarFallback className="bg-orange-100 text-lg font-semibold text-orange-600">
                {initials}
              </AvatarFallback>
            </Avatar>
          )}
          <div>
            <Input
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              disabled={uploading || formik.isSubmitting}
              aria-label="Upload profile photo"
            />
            <div className="mt-2 flex items-center gap-3">
              <p className="text-xs text-gray-500">Image files up to 5 MB.</p>
              {(avatarPreview || formik.values.avatar) && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={removeAvatar}
                  disabled={uploading || formik.isSubmitting}
                  className="h-auto p-0 text-xs text-red-600 hover:bg-transparent hover:text-red-700"
                >
                  Remove photo
                </Button>
              )}
            </div>
          </div>
          {uploading && <Loader2 className="animate-spin text-orange-500" size={20} />}
          {!uploading && <Camera className="text-gray-400" size={20} />}
        </CardContent>
      </Card>

      <Card className="border border-gray-200 bg-white">
        <CardContent className="pt-6">
          <form onSubmit={formik.handleSubmit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              {field("name", "Full name")}
              {field("email", "Email address", { type: "email" })}
              {field("phoneNumber", "Phone number", { type: "tel" })}
            </div>
            {field("bio", "Bio", { multiline: true })}
            {field("address", "Address", { multiline: true })}
            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => navigate("/admin/account/profile")}>
                Cancel
              </Button>
              <Button type="submit" disabled={formik.isSubmitting || uploading} className="bg-orange-500 hover:bg-orange-600">
                {formik.isSubmitting && <Loader2 className="mr-2 animate-spin" size={16} />}
                Save changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default UpdateAdminProfile
