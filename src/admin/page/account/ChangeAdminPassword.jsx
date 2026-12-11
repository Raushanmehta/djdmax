import React from "react"
import { useFormik } from "formik"
import * as Yup from "yup"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { adminAPI } from "@/lib/api"

const ChangeAdminPassword = () => {
  const formik = useFormik({
    initialValues: { currentPassword: "", password: "", confirmPassword: "" },
    validationSchema: Yup.object({
      currentPassword: Yup.string().required("Current password is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("New password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Please confirm your new password"),
    }),
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      try {
        const response = await adminAPI.updatePassword({
          currentPassword: values.currentPassword,
          password: values.password,
        })
        toast.success(response.message || "Password changed successfully")
        resetForm()
      } catch (error) {
        toast.error(error.message || "Failed to change password")
      } finally {
        setSubmitting(false)
      }
    },
  })

  const passwordField = (name, label) => (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-gray-700">{label}</label>
      <Input
        id={name}
        name={name}
        type="password"
        autoComplete={name === "currentPassword" ? "current-password" : "new-password"}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.touched[name] && formik.errors[name] && (
        <p className="mt-1 text-sm text-red-500">{formik.errors[name]}</p>
      )}
    </div>
  )

  return (
    <div className="mx-auto  space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Change Password</h2>
        <p className="mt-1 text-sm text-gray-500">Verify your current password before choosing a new one.</p>
      </div>
      <Card className="border border-gray-200 bg-white">
        <CardContent className="pt-6">
          <form onSubmit={formik.handleSubmit} className="space-y-5">
            {passwordField("currentPassword", "Current password")}
            <div className="text-right">
              <Link
                to="/admin/forgot-password"
                className="text-sm font-medium text-orange-600 hover:text-orange-700 hover:underline"
              >
                Forgot your password? Reset it by email
              </Link>
            </div>
            {passwordField("password", "New password")}
            {passwordField("confirmPassword", "Confirm new password")}
            <div className="flex justify-end">
              <Button type="submit" disabled={formik.isSubmitting} className="bg-orange-500 hover:bg-orange-600">
                {formik.isSubmitting && <Loader2 className="mr-2 animate-spin" size={16} />}
                Update password
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default ChangeAdminPassword
