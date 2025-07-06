import React, { useState } from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  Input,
  Button,
  Select,
  Option,
  Textarea,
  Checkbox,
  Alert,
} from "@material-tailwind/react";
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  CalendarIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

export function CreateCustomerAccount() {
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    middleName: "",
    email: "",
    phone: "",
    alternatePhone: "",
    dateOfBirth: "",
    gender: "",
    nationality: "",
    civilStatus: "",
    
    // Address Information
    streetAddress: "",
    city: "",
    province: "",
    postalCode: "",
    country: "Philippines",
    
    // Emergency Contact
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelationship: "",
    
    // Account Information
    username: "",
    password: "",
    confirmPassword: "",
    accountType: "customer",
    
    // Lot Assignment
    section: "",
    lotNumber: "",
    lotType: "",
    purchaseDate: "",
    paymentPlan: "",
    
    // Additional Information
    occupation: "",
    employer: "",
    monthlyIncome: "",
    sourceOfFunds: "",
    notes: "",
    
    // Terms and Conditions
    agreeToTerms: false,
    agreeToPrivacyPolicy: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Required fields validation
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (!formData.confirmPassword) newErrors.confirmPassword = "Please confirm password";
    if (!formData.section.trim()) newErrors.section = "Section is required";
    if (!formData.lotNumber.trim()) newErrors.lotNumber = "Lot number is required";

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Password validation
    if (formData.password && formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long";
    }

    if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Phone validation
    const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
    if (formData.phone && !phoneRegex.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    // Terms agreement validation
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = "You must agree to the terms and conditions";
    }

    if (!formData.agreeToPrivacyPolicy) {
      newErrors.agreeToPrivacyPolicy = "You must agree to the privacy policy";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // TODO: Replace with actual API call
      console.log("Creating customer account:", formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitSuccess(true);
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          firstName: "",
          lastName: "",
          middleName: "",
          email: "",
          phone: "",
          alternatePhone: "",
          dateOfBirth: "",
          gender: "",
          nationality: "",
          civilStatus: "",
          streetAddress: "",
          city: "",
          province: "",
          postalCode: "",
          country: "Philippines",
          emergencyContactName: "",
          emergencyContactPhone: "",
          emergencyContactRelationship: "",
          username: "",
          password: "",
          confirmPassword: "",
          accountType: "customer",
          section: "",
          lotNumber: "",
          lotType: "",
          purchaseDate: "",
          paymentPlan: "",
          occupation: "",
          employer: "",
          monthlyIncome: "",
          sourceOfFunds: "",
          notes: "",
          agreeToTerms: false,
          agreeToPrivacyPolicy: false,
        });
        setSubmitSuccess(false);
      }, 3000);
      
    } catch (error) {
      console.error("Error creating customer account:", error);
      setErrors({ submit: "Failed to create account. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      middleName: "",
      email: "",
      phone: "",
      alternatePhone: "",
      dateOfBirth: "",
      gender: "",
      nationality: "",
      civilStatus: "",
      streetAddress: "",
      city: "",
      province: "",
      postalCode: "",
      country: "Philippines",
      emergencyContactName: "",
      emergencyContactPhone: "",
      emergencyContactRelationship: "",
      username: "",
      password: "",
      confirmPassword: "",
      accountType: "customer",
      section: "",
      lotNumber: "",
      lotType: "",
      purchaseDate: "",
      paymentPlan: "",
      occupation: "",
      employer: "",
      monthlyIncome: "",
      sourceOfFunds: "",
      notes: "",
      agreeToTerms: false,
      agreeToPrivacyPolicy: false,
    });
    setErrors({});
  };

  return (
    <div className="mt-12 mb-8 flex flex-col gap-12">
      <Card>
        <CardHeader variant="gradient" color="blue" className="mb-8 p-6">
          <Typography variant="h6" color="white">
            <UserIcon className="h-6 w-6 inline mr-2" />
            Create Customer Account
          </Typography>
        </CardHeader>
        <CardBody className="overflow-x-auto px-0 pt-0 pb-2">
          {submitSuccess && (
            <Alert
              icon={<CheckCircleIcon className="h-6 w-6" />}
              className="mb-4 border-l-4 border-[#2ec946] bg-[#2ec946]/10 text-[#2ec946]"
            >
              Customer account created successfully! The customer will receive an email with their login credentials.
            </Alert>
          )}

          {errors.submit && (
            <Alert
              icon={<ExclamationTriangleIcon className="h-6 w-6" />}
              className="mb-4 border-l-4 border-red-500 bg-red-500/10 text-red-500"
            >
              {errors.submit}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="p-6">
            {/* Personal Information Section */}
            <div className="mb-8">
              <Typography variant="h5" color="blue-gray" className="mb-4">
                Personal Information
              </Typography>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Input
                  type="text"
                  label="First Name *"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  error={!!errors.firstName}
                  icon={<UserIcon className="h-4 w-4" />}
                />
                {errors.firstName && (
                  <Typography variant="small" color="red" className="mt-1">
                    {errors.firstName}
                  </Typography>
                )}

                <Input
                  type="text"
                  label="Last Name *"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  error={!!errors.lastName}
                  icon={<UserIcon className="h-4 w-4" />}
                />
                {errors.lastName && (
                  <Typography variant="small" color="red" className="mt-1">
                    {errors.lastName}
                  </Typography>
                )}

                <Input
                  type="text"
                  label="Middle Name"
                  value={formData.middleName}
                  onChange={(e) => handleInputChange("middleName", e.target.value)}
                />

                <Input
                  type="email"
                  label="Email Address *"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  error={!!errors.email}
                  icon={<EnvelopeIcon className="h-4 w-4" />}
                />
                {errors.email && (
                  <Typography variant="small" color="red" className="mt-1">
                    {errors.email}
                  </Typography>
                )}

                <Input
                  type="tel"
                  label="Phone Number *"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  error={!!errors.phone}
                  icon={<PhoneIcon className="h-4 w-4" />}
                />
                {errors.phone && (
                  <Typography variant="small" color="red" className="mt-1">
                    {errors.phone}
                  </Typography>
                )}

                <Input
                  type="tel"
                  label="Alternate Phone"
                  value={formData.alternatePhone}
                  onChange={(e) => handleInputChange("alternatePhone", e.target.value)}
                />

                <Input
                  type="date"
                  label="Date of Birth"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  icon={<CalendarIcon className="h-4 w-4" />}
                />

                <Select
                  label="Gender"
                  value={formData.gender}
                  onChange={(value) => handleInputChange("gender", value)}
                >
                  <Option value="male">Male</Option>
                  <Option value="female">Female</Option>
                  <Option value="other">Other</Option>
                </Select>

                <Input
                  type="text"
                  label="Nationality"
                  value={formData.nationality}
                  onChange={(e) => handleInputChange("nationality", e.target.value)}
                />

                <Select
                  label="Civil Status"
                  value={formData.civilStatus}
                  onChange={(value) => handleInputChange("civilStatus", value)}
                >
                  <Option value="single">Single</Option>
                  <Option value="married">Married</Option>
                  <Option value="widowed">Widowed</Option>
                  <Option value="divorced">Divorced</Option>
                </Select>
              </div>
            </div>

            {/* Address Information Section */}
            <div className="mb-8">
              <Typography variant="h5" color="blue-gray" className="mb-4">
                Address Information
              </Typography>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  type="text"
                  label="Street Address"
                  value={formData.streetAddress}
                  onChange={(e) => handleInputChange("streetAddress", e.target.value)}
                  icon={<MapPinIcon className="h-4 w-4" />}
                />

                <Input
                  type="text"
                  label="City"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                />

                <Input
                  type="text"
                  label="Province"
                  value={formData.province}
                  onChange={(e) => handleInputChange("province", e.target.value)}
                />

                <Input
                  type="text"
                  label="Postal Code"
                  value={formData.postalCode}
                  onChange={(e) => handleInputChange("postalCode", e.target.value)}
                />

                <Input
                  type="text"
                  label="Country"
                  value={formData.country}
                  onChange={(e) => handleInputChange("country", e.target.value)}
                />
              </div>
            </div>

            {/* Emergency Contact Section */}
            <div className="mb-8">
              <Typography variant="h5" color="blue-gray" className="mb-4">
                Emergency Contact
              </Typography>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  type="text"
                  label="Emergency Contact Name"
                  value={formData.emergencyContactName}
                  onChange={(e) => handleInputChange("emergencyContactName", e.target.value)}
                />

                <Input
                  type="tel"
                  label="Emergency Contact Phone"
                  value={formData.emergencyContactPhone}
                  onChange={(e) => handleInputChange("emergencyContactPhone", e.target.value)}
                />

                <Input
                  type="text"
                  label="Relationship"
                  value={formData.emergencyContactRelationship}
                  onChange={(e) => handleInputChange("emergencyContactRelationship", e.target.value)}
                />
              </div>
            </div>

            {/* Account Information Section */}
            <div className="mb-8">
              <Typography variant="h5" color="blue-gray" className="mb-4">
                Account Information
              </Typography>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  type="text"
                  label="Username *"
                  value={formData.username}
                  onChange={(e) => handleInputChange("username", e.target.value)}
                  error={!!errors.username}
                />
                {errors.username && (
                  <Typography variant="small" color="red" className="mt-1">
                    {errors.username}
                  </Typography>
                )}

                <Input
                  type="password"
                  label="Password *"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  error={!!errors.password}
                />
                {errors.password && (
                  <Typography variant="small" color="red" className="mt-1">
                    {errors.password}
                  </Typography>
                )}

                <Input
                  type="password"
                  label="Confirm Password *"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  error={!!errors.confirmPassword}
                />
                {errors.confirmPassword && (
                  <Typography variant="small" color="red" className="mt-1">
                    {errors.confirmPassword}
                  </Typography>
                )}

                <Select
                  label="Account Type"
                  value={formData.accountType}
                  onChange={(value) => handleInputChange("accountType", value)}
                >
                  <Option value="customer">Customer</Option>
                  <Option value="premium">Premium Customer</Option>
                </Select>
              </div>
            </div>

            {/* Lot Assignment Section */}
            <div className="mb-8">
              <Typography variant="h5" color="blue-gray" className="mb-4">
                Lot Assignment
              </Typography>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Input
                  type="text"
                  label="Section *"
                  value={formData.section}
                  onChange={(e) => handleInputChange("section", e.target.value)}
                  error={!!errors.section}
                />
                {errors.section && (
                  <Typography variant="small" color="red" className="mt-1">
                    {errors.section}
                  </Typography>
                )}

                <Input
                  type="text"
                  label="Lot Number *"
                  value={formData.lotNumber}
                  onChange={(e) => handleInputChange("lotNumber", e.target.value)}
                  error={!!errors.lotNumber}
                />
                {errors.lotNumber && (
                  <Typography variant="small" color="red" className="mt-1">
                    {errors.lotNumber}
                  </Typography>
                )}

                <Select
                  label="Lot Type"
                  value={formData.lotType}
                  onChange={(value) => handleInputChange("lotType", value)}
                >
                  <Option value="single">Single</Option>
                  <Option value="family">Family</Option>
                  <Option value="mausoleum">Mausoleum</Option>
                  <Option value="columbarium">Columbarium</Option>
                </Select>

                <Input
                  type="date"
                  label="Purchase Date"
                  value={formData.purchaseDate}
                  onChange={(e) => handleInputChange("purchaseDate", e.target.value)}
                  icon={<CalendarIcon className="h-4 w-4" />}
                />

                <Select
                  label="Payment Plan"
                  value={formData.paymentPlan}
                  onChange={(value) => handleInputChange("paymentPlan", value)}
                >
                  <Option value="full">Full Payment</Option>
                  <Option value="monthly">Monthly</Option>
                  <Option value="quarterly">Quarterly</Option>
                  <Option value="annually">Annually</Option>
                </Select>
              </div>
            </div>

            {/* Additional Information Section */}
            <div className="mb-8">
              <Typography variant="h5" color="blue-gray" className="mb-4">
                Additional Information
              </Typography>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  type="text"
                  label="Occupation"
                  value={formData.occupation}
                  onChange={(e) => handleInputChange("occupation", e.target.value)}
                />

                <Input
                  type="text"
                  label="Employer"
                  value={formData.employer}
                  onChange={(e) => handleInputChange("employer", e.target.value)}
                />

                <Input
                  type="text"
                  label="Monthly Income"
                  value={formData.monthlyIncome}
                  onChange={(e) => handleInputChange("monthlyIncome", e.target.value)}
                />

                <Select
                  label="Source of Funds"
                  value={formData.sourceOfFunds}
                  onChange={(value) => handleInputChange("sourceOfFunds", value)}
                >
                  <Option value="salary">Salary</Option>
                  <Option value="business">Business</Option>
                  <Option value="investment">Investment</Option>
                  <Option value="inheritance">Inheritance</Option>
                  <Option value="other">Other</Option>
                </Select>
              </div>

              <div className="mt-4">
                <Textarea
                  label="Additional Notes"
                  value={formData.notes}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                  rows={4}
                />
              </div>
            </div>

            {/* Terms and Conditions Section */}
            <div className="mb-8">
              <Typography variant="h5" color="blue-gray" className="mb-4">
                Terms and Conditions
              </Typography>
              <div className="space-y-4">
                <Checkbox
                  label="I agree to the Terms and Conditions *"
                  checked={formData.agreeToTerms}
                  onChange={(e) => handleInputChange("agreeToTerms", e.target.checked)}
                  error={!!errors.agreeToTerms}
                />
                {errors.agreeToTerms && (
                  <Typography variant="small" color="red" className="mt-1">
                    {errors.agreeToTerms}
                  </Typography>
                )}

                <Checkbox
                  label="I agree to the Privacy Policy *"
                  checked={formData.agreeToPrivacyPolicy}
                  onChange={(e) => handleInputChange("agreeToPrivacyPolicy", e.target.checked)}
                  error={!!errors.agreeToPrivacyPolicy}
                />
                {errors.agreeToPrivacyPolicy && (
                  <Typography variant="small" color="red" className="mt-1">
                    {errors.agreeToPrivacyPolicy}
                  </Typography>
                )}
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-4">
              <Button
                variant="outlined"
                color="red"
                onClick={resetForm}
                disabled={isSubmitting}
              >
                Reset Form
              </Button>
              <Button
                type="submit"
                variant="gradient"
                color="blue"
                disabled={isSubmitting}
                className="flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    Creating Account...
                  </>
                ) : (
                  <>
                    <UserIcon className="h-4 w-4" />
                    Create Customer Account
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
} 