import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  Building2,
  MapPin,
  Phone,
  UserRound,
  BedDouble,
  Wifi,
  Car,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  Plus,
  Home,
  Sparkles,
  FileText,
  Loader2,
  AlertCircle,
  Layers3,
  Bath,
  Utensils,
  Snowflake,
  WashingMachine,
  Dumbbell,
  Cctv,
  Sofa,
  Zap,
  Droplets,
  CircleCheck,
  CircleX,
} from "lucide-react";

const API_URL = "http://localhost:3000/api/owner/properties";

const initialFormData = {
  propertyName: "",
  propertyType: "Boys PG",
  description: "",
  address: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  contactPerson: "",
  contactNumber: "",
  totalFloors: "1",
  totalRooms: "",
  totalBeds: "",
  foodIncluded: false,
  foodType: "Not Available",
  amenities: [],
};

const propertyTypes = [
  "Boys PG",
  "Girls PG",
  "Co-living",
  "Hostel",
];

const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
];

const amenitiesList = [
  { name: "Wi-Fi", icon: Wifi, description: "Internet connectivity" },
  { name: "Parking", icon: Car, description: "Vehicle parking space" },
  { name: "CCTV", icon: Cctv, description: "Security cameras" },
  { name: "Security", icon: ShieldCheck, description: "Security services" },
  { name: "AC", icon: Snowflake, description: "Air conditioning" },
  {
    name: "Washing Machine",
    icon: WashingMachine,
    description: "Laundry facility",
  },
  { name: "Food", icon: Utensils, description: "Meal facility" },
  {
    name: "Attached Bathroom",
    icon: Bath,
    description: "Private bathroom",
  },
  {
    name: "Common Kitchen",
    icon: Home,
    description: "Shared kitchen",
  },
  { name: "Gym", icon: Dumbbell, description: "Fitness facility" },
  {
    name: "Power Backup",
    icon: Zap,
    description: "Electricity backup",
  },
  {
    name: "Water Supply",
    icon: Droplets,
    description: "Water availability",
  },
  {
    name: "Furnished",
    icon: Sofa,
    description: "Furnished accommodation",
  },
];

function AddProperties() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));

    setSubmitError("");
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    updateField(name, value);
  };

  const handleFoodSelection = (value) => {
    setFormData((previous) => ({
      ...previous,
      foodIncluded: value,
      foodType: value ? "Vegetarian" : "Not Available",
    }));

    setSubmitError("");
  };

  const toggleAmenity = (amenity) => {
    setFormData((previous) => ({
      ...previous,
      amenities: previous.amenities.includes(amenity)
        ? previous.amenities.filter((item) => item !== amenity)
        : [...previous.amenities, amenity],
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    const requiredFields = [
      ["propertyName", "Property name is required."],
      ["address", "Property address is required."],
      ["city", "City is required."],
      ["state", "State is required."],
      ["pincode", "Pincode is required."],
      ["contactPerson", "Contact person is required."],
      ["contactNumber", "Contact number is required."],
      ["totalFloors", "Number of floors is required."],
      ["totalRooms", "Total rooms are required."],
      ["totalBeds", "Total beds are required."],
    ];

    requiredFields.forEach(([field, message]) => {
      if (!String(formData[field]).trim()) {
        newErrors[field] = message;
      }
    });

    if (
      formData.contactNumber &&
      !/^[6-9]\d{9}$/.test(formData.contactNumber)
    ) {
      newErrors.contactNumber =
        "Enter a valid 10-digit Indian mobile number.";
    }

    if (formData.pincode && !/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit pincode.";
    }

    const positiveFields = [
      "totalFloors",
      "totalRooms",
      "totalBeds",
    ];

    positiveFields.forEach((field) => {
      const value = formData[field];

      if (
        value !== "" &&
        (!Number.isInteger(Number(value)) || Number(value) < 1)
      ) {
        newErrors[field] = "Enter a valid positive whole number.";
      }
    });

    if (formData.description.length > 1000) {
      newErrors.description =
        "Description cannot exceed 1000 characters.";
    }

    if (
      formData.foodIncluded &&
      formData.foodType === "Not Available"
    ) {
      newErrors.foodType = "Please select an available food type.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitError("");
    setSuccessMessage("");

    if (loading) return;

    if (!validateForm()) {
      setSubmitError("Please correct the highlighted fields.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...formData,
        propertyName: formData.propertyName.trim(),
        description: formData.description.trim(),
        address: formData.address.trim(),
        landmark: formData.landmark.trim(),
        city: formData.city.trim(),
        contactPerson: formData.contactPerson.trim(),
        contactNumber: formData.contactNumber.trim(),
        totalFloors: Number(formData.totalFloors),
        totalRooms: Number(formData.totalRooms),
        totalBeds: Number(formData.totalBeds),
        foodType: formData.foodIncluded
          ? formData.foodType
          : "Not Available",
      };

      const response = await axios.post(API_URL, payload, {
        withCredentials: true,
        timeout: 30000,
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.data?.success) {
        const message =
          response.data.message || "Property added successfully.";

        setSuccessMessage(message);

        setTimeout(() => {
          navigate("/owner/properties/allproperties", {
            replace: true,
            state: {
              successMessage: message,
            },
          });
        }, 1000);
      } else {
        setSubmitError(
          response.data?.message || "Unable to add property."
        );
      }
    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/login", { replace: true });
        return;
      }

      setSubmitError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full rounded-xl border ${
      errors[field]
        ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
        : "border-blue-100 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
    } bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400`;

  const labelClass =
    "mb-2 block text-xs font-semibold tracking-wide text-slate-700";

  const SectionHeading = ({
    icon: Icon,
    title,
    description,
    number,
  }) => (
    <div className="mb-6 flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
        <Icon size={20} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-slate-900">
            {title}
          </h3>

          <span className="rounded-md border border-blue-100 bg-blue-50 px-2 py-0.5 text-[9px] font-bold text-blue-600">
            {number}
          </span>
        </div>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );

  const FieldError = ({ field }) =>
    errors[field] ? (
      <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-red-500">
        <AlertCircle size={12} />
        {errors[field]}
      </p>
    ) : null;

  const FoodOption = ({ value, title, description, icon: Icon }) => {
    const selected = formData.foodIncluded === value;

    return (
      <label
        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition duration-200 ${
          selected
            ? "border-blue-300 bg-blue-50 shadow-sm"
            : "border-blue-100 bg-white hover:border-blue-200 hover:bg-sky-50/50"
        }`}
      >
        <input
          type="radio"
          name="foodIncluded"
          checked={selected}
          onChange={() => handleFoodSelection(value)}
          className="sr-only"
        />

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
            selected
              ? "border-blue-200 bg-blue-100 text-blue-600"
              : "border-slate-100 bg-slate-50 text-slate-400"
          }`}
        >
          <Icon size={19} />
        </div>

        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-bold ${
              selected ? "text-blue-700" : "text-slate-700"
            }`}
          >
            {title}
          </p>

          <p className="mt-1 text-[10px] text-slate-500">
            {description}
          </p>
        </div>

        <div
          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
            selected
              ? "border-blue-600 bg-blue-600 text-white"
              : "border-slate-300 text-transparent"
          }`}
        >
          {selected && <Check size={12} strokeWidth={3} />}
        </div>
      </label>
    );
  };

  const sectionClass =
    "rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_8px_30px_rgba(37,99,235,0.045)] sm:p-7";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F4FAFF] text-slate-800">
      {/* Arctic Sky Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-sky-200/40 blur-[120px]" />
        <div className="absolute -left-40 top-1/2 h-96 w-96 rounded-full bg-blue-200/30 blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 h-72 w-72 rounded-full bg-cyan-100/40 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[1500px]">
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <Link
              to="/owner/dashboard"
              className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-blue-600"
            >
              <ArrowLeft size={15} />
              Back to Dashboard
            </Link>

            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              <span className="text-[10px] font-bold tracking-[2px] text-blue-600">
                PROPERTY MANAGEMENT SYSTEM
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Add New{" "}
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 bg-clip-text text-transparent">
                Property
              </span>
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Register your PG, hostel, or co-living property.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-white px-4 py-3 shadow-[0_4px_18px_rgba(37,99,235,0.05)]">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Sparkles size={18} />
            </div>

            <div>
              <p className="text-xs font-bold text-blue-700">
                PROPERTY SETUP
              </p>
              <p className="mt-1 text-[10px] text-slate-500">
                Complete all required details
              </p>
            </div>
          </div>
        </div>

        {/* Information Banner */}
        <div className="mb-7 flex items-start gap-3 rounded-xl border border-blue-100 bg-gradient-to-r from-white to-blue-50/70 p-4 shadow-sm">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <AlertCircle size={17} />
          </div>

          <p className="text-xs leading-6 text-slate-600">
            Enter accurate property information. Fields marked with{" "}
            <span className="font-bold text-blue-600">*</span> are mandatory.
            You can update your property information later.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Main Form */}
            <div className="space-y-6 xl:col-span-2">
              {/* Section 1: Basic Information */}
              <section className={sectionClass}>
                <SectionHeading
                  icon={Building2}
                  title="Basic Property Information"
                  description="Enter the basic identity and description of your property."
                  number="01"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Property Name <span className="text-blue-600">*</span>
                    </label>

                    <input
                      name="propertyName"
                      value={formData.propertyName}
                      onChange={handleInputChange}
                      placeholder="e.g. Sunrise Boys PG"
                      className={inputClass("propertyName")}
                    />

                    <FieldError field="propertyName" />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Property Type <span className="text-blue-600">*</span>
                    </label>

                    <select
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleInputChange}
                      className={inputClass("propertyType")}
                    >
                      {propertyTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Number of Floors <span className="text-blue-600">*</span>
                    </label>

                    <input
                      type="number"
                      name="totalFloors"
                      min="1"
                      step="1"
                      value={formData.totalFloors}
                      onChange={handleInputChange}
                      placeholder="e.g. 3"
                      className={inputClass("totalFloors")}
                    />

                    <FieldError field="totalFloors" />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Property Description
                    </label>

                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      maxLength={1000}
                      placeholder="Describe your property, its surroundings, rules, and special features..."
                      className={`${inputClass("description")} resize-none`}
                    />

                    <p className="mt-1 text-right text-[10px] text-slate-400">
                      {formData.description.length}/1000
                    </p>

                    <FieldError field="description" />
                  </div>
                </div>
              </section>

              {/* Section 2: Address */}
              <section className={sectionClass}>
                <SectionHeading
                  icon={MapPin}
                  title="Property Location"
                  description="Provide the complete address of your PG or hostel."
                  number="02"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Full Address <span className="text-blue-600">*</span>
                    </label>

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Building number, street, area, locality..."
                      className={`${inputClass("address")} resize-none`}
                    />

                    <FieldError field="address" />
                  </div>

                  <div>
                    <label className={labelClass}>Nearby Landmark</label>

                    <input
                      name="landmark"
                      value={formData.landmark}
                      onChange={handleInputChange}
                      placeholder="e.g. Near Metro Station"
                      className={inputClass("landmark")}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      City <span className="text-blue-600">*</span>
                    </label>

                    <input
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Enter city"
                      className={inputClass("city")}
                    />

                    <FieldError field="city" />
                  </div>

                  <div>
                    <label className={labelClass}>
                      State <span className="text-blue-600">*</span>
                    </label>

                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className={inputClass("state")}
                    >
                      <option value="">Select state</option>

                      {states.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                    </select>

                    <FieldError field="state" />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Pincode <span className="text-blue-600">*</span>
                    </label>

                    <input
                      name="pincode"
                      inputMode="numeric"
                      maxLength={6}
                      value={formData.pincode}
                      onChange={(event) =>
                        updateField(
                          "pincode",
                          event.target.value.replace(/\D/g, "")
                        )
                      }
                      placeholder="6-digit pincode"
                      className={inputClass("pincode")}
                    />

                    <FieldError field="pincode" />
                  </div>
                </div>
              </section>

              {/* Section 3: Contact Information */}
              <section className={sectionClass}>
                <SectionHeading
                  icon={UserRound}
                  title="Contact Information"
                  description="Contact details for property-related communication."
                  number="03"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Contact Person <span className="text-blue-600">*</span>
                    </label>

                    <div className="relative">
                      <UserRound
                        size={16}
                        className="absolute left-4 top-4 text-slate-400"
                      />

                      <input
                        name="contactPerson"
                        value={formData.contactPerson}
                        onChange={handleInputChange}
                        placeholder="Full name"
                        className={`${inputClass("contactPerson")} pl-11`}
                      />
                    </div>

                    <FieldError field="contactPerson" />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Contact Number <span className="text-blue-600">*</span>
                    </label>

                    <div className="relative">
                      <Phone
                        size={16}
                        className="absolute left-4 top-4 text-slate-400"
                      />

                      <input
                        name="contactNumber"
                        inputMode="numeric"
                        maxLength={10}
                        value={formData.contactNumber}
                        onChange={(event) =>
                          updateField(
                            "contactNumber",
                            event.target.value.replace(/\D/g, "")
                          )
                        }
                        placeholder="10-digit mobile number"
                        className={`${inputClass("contactNumber")} pl-11`}
                      />
                    </div>

                    <FieldError field="contactNumber" />
                  </div>
                </div>
              </section>

              {/* Section 4: Rooms and Beds */}
              <section className={sectionClass}>
                <SectionHeading
                  icon={BedDouble}
                  title="Rooms & Accommodation"
                  description="Define the total accommodation capacity of your property."
                  number="04"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Total Rooms <span className="text-blue-600">*</span>
                    </label>

                    <div className="relative">
                      <Building2
                        size={16}
                        className="absolute left-4 top-4 text-slate-400"
                      />

                      <input
                        type="number"
                        min="1"
                        step="1"
                        name="totalRooms"
                        value={formData.totalRooms}
                        onChange={handleInputChange}
                        placeholder="e.g. 20"
                        className={`${inputClass("totalRooms")} pl-11`}
                      />
                    </div>

                    <FieldError field="totalRooms" />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Total Beds <span className="text-blue-600">*</span>
                    </label>

                    <div className="relative">
                      <BedDouble
                        size={16}
                        className="absolute left-4 top-4 text-slate-400"
                      />

                      <input
                        type="number"
                        min="1"
                        step="1"
                        name="totalBeds"
                        value={formData.totalBeds}
                        onChange={handleInputChange}
                        placeholder="e.g. 60"
                        className={`${inputClass("totalBeds")} pl-11`}
                      />
                    </div>

                    <FieldError field="totalBeds" />
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                    <Layers3 size={16} />
                    Property Capacity
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] text-slate-500">
                        Total Rooms
                      </p>

                      <p className="mt-1 text-2xl font-bold text-slate-900">
                        {formData.totalRooms || "0"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] text-slate-500">
                        Total Beds
                      </p>

                      <p className="mt-1 text-2xl font-bold text-blue-600">
                        {formData.totalBeds || "0"}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 5: Food Services */}
              <section className={sectionClass}>
                <SectionHeading
                  icon={Utensils}
                  title="Food & Meal Services"
                  description="Specify whether meals are included in the accommodation."
                  number="05"
                />

                <div>
                  <label className={labelClass}>
                    Is Food Available?{" "}
                    <span className="text-blue-600">*</span>
                  </label>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <FoodOption
                      value={true}
                      title="Yes, Food Available"
                      description="Meals are provided to residents."
                      icon={CircleCheck}
                    />

                    <FoodOption
                      value={false}
                      title="No, Food Not Available"
                      description="Meals are not provided."
                      icon={CircleX}
                    />
                  </div>
                </div>

                {formData.foodIncluded && (
                  <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                    <label className={labelClass}>
                      Food Type <span className="text-blue-600">*</span>
                    </label>

                    <select
                      value={formData.foodType}
                      onChange={(event) =>
                        updateField("foodType", event.target.value)
                      }
                      className={inputClass("foodType")}
                    >
                      <option value="Not Available" disabled>
                        Select food type
                      </option>
                      <option value="Vegetarian">Vegetarian</option>
                      <option value="Non-Vegetarian">Non-Vegetarian</option>
                      <option value="Both">
                        Both Vegetarian & Non-Vegetarian
                      </option>
                    </select>

                    <FieldError field="foodType" />
                  </div>
                )}

                {!formData.foodIncluded && (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <AlertCircle
                      size={15}
                      className="shrink-0 text-slate-400"
                    />
                    <p className="text-[11px] text-slate-500">
                      Food services are marked as unavailable for this property.
                    </p>
                  </div>
                )}
              </section>

              {/* Section 6: Amenities */}
              <section className={sectionClass}>
                <SectionHeading
                  icon={Sparkles}
                  title="Available Property Amenities"
                  description="Select the facilities that are actually available at your property."
                  number="06"
                />

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-500">
                    Choose all applicable facilities.
                  </p>

                  <span className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-700">
                    {formData.amenities.length} SELECTED
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {amenitiesList.map((amenity) => {
                    const Icon = amenity.icon;

                    const selected = formData.amenities.includes(
                      amenity.name
                    );

                    return (
                      <button
                        type="button"
                        key={amenity.name}
                        aria-pressed={selected}
                        onClick={() => toggleAmenity(amenity.name)}
                        className={`group relative flex min-h-[94px] items-start gap-3 rounded-xl border p-3 text-left transition duration-200 ${
                          selected
                            ? "border-blue-300 bg-blue-50 shadow-sm"
                            : "border-blue-100 bg-white hover:border-blue-200 hover:bg-sky-50/60"
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                            selected
                              ? "border-blue-200 bg-blue-100 text-blue-600"
                              : "border-slate-100 bg-slate-50 text-slate-400 group-hover:border-blue-100 group-hover:text-blue-600"
                          }`}
                        >
                          <Icon size={19} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p
                            className={`text-xs font-bold ${
                              selected ? "text-blue-700" : "text-slate-700"
                            }`}
                          >
                            {amenity.name}
                          </p>

                          <p className="mt-1 text-[10px] leading-4 text-slate-500">
                            {amenity.description}
                          </p>
                        </div>

                        <div
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                            selected
                              ? "border-blue-600 bg-blue-600 text-white"
                              : "border-slate-200 bg-white text-transparent"
                          }`}
                        >
                          {selected && <Check size={13} strokeWidth={3} />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
                  <AlertCircle
                    size={15}
                    className="mt-0.5 shrink-0 text-blue-500"
                  />

                  <p className="text-[10px] leading-5 text-slate-600">
                    Only select amenities that are currently available
                    to residents. You can update these selections later.
                  </p>
                </div>
              </section>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6 xl:col-span-1">
              <div className="sticky top-[105px] space-y-5">
                {/* Property Summary */}
                <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_8px_30px_rgba(37,99,235,0.06)]">
                  <div className="border-b border-blue-100 bg-gradient-to-r from-blue-50 via-white to-sky-100 p-5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                        <Sparkles size={17} />
                      </div>

                      <h3 className="text-sm font-bold text-slate-900">
                        Property Summary
                      </h3>
                    </div>

                    <p className="mt-2 text-[10px] text-slate-500">
                      Live preview of your information
                    </p>
                  </div>

                  <div className="space-y-5 p-5">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Property Name
                      </p>

                      <p className="mt-1 break-words text-sm font-bold text-slate-900">
                        {formData.propertyName || "Your Property Name"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Property Type
                      </p>

                      <p className="mt-1 text-sm font-semibold text-blue-600">
                        {formData.propertyType}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-[10px] text-slate-500">
                          Total Rooms
                        </p>

                        <p className="mt-1 text-xl font-bold text-slate-900">
                          {formData.totalRooms || "0"}
                        </p>
                      </div>

                      <div className="rounded-xl bg-blue-50 p-3">
                        <p className="text-[10px] text-slate-500">
                          Total Beds
                        </p>

                        <p className="mt-1 text-xl font-bold text-blue-600">
                          {formData.totalBeds || "0"}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold text-slate-400">
                        Location
                      </p>

                      <p className="mt-1 flex items-start gap-2 text-xs leading-5 text-slate-600">
                        <MapPin
                          size={14}
                          className="mt-0.5 shrink-0 text-blue-500"
                        />

                        {formData.city
                          ? `${formData.city}${
                              formData.state ? `, ${formData.state}` : ""
                            }`
                          : "Location not added"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold text-slate-400">
                        Contact Person
                      </p>

                      <p className="mt-1 flex items-center gap-2 text-xs text-slate-600">
                        <UserRound size={14} className="text-blue-500" />
                        {formData.contactPerson || "Not added"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold text-slate-400">
                        Contact Number
                      </p>

                      <p className="mt-1 flex items-center gap-2 text-xs text-slate-600">
                        <Phone size={14} className="text-blue-500" />
                        {formData.contactNumber || "Not added"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold text-slate-400">
                        Food Availability
                      </p>

                      <div className="mt-2 flex items-center gap-2">
                        {formData.foodIncluded ? (
                          <>
                            <CircleCheck
                              size={15}
                              className="text-emerald-600"
                            />
                            <span className="text-xs font-semibold text-emerald-700">
                              Available
                            </span>
                            <span className="text-[10px] text-slate-500">
                              ({formData.foodType})
                            </span>
                          </>
                        ) : (
                          <>
                            <CircleX
                              size={15}
                              className="text-slate-400"
                            />
                            <span className="text-xs font-semibold text-slate-500">
                              Not Available
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold text-slate-400">
                        Available Amenities
                      </p>

                      <div className="mt-2 flex flex-wrap gap-2">
                        {formData.amenities.length ? (
                          formData.amenities.map((amenity) => (
                            <span
                              key={amenity}
                              className="rounded-lg border border-blue-100 bg-blue-50 px-2 py-1 text-[9px] font-medium text-blue-700"
                            >
                              {amenity}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400">
                            No amenities selected
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 border-t border-blue-100 pt-4 text-[10px] text-slate-500">
                      <ShieldCheck
                        size={15}
                        className="text-emerald-600"
                      />
                      Owner account protected
                    </div>
                  </div>
                </div>

                {/* Submission Card */}
                <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white via-white to-blue-50 p-5 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <FileText size={17} />
                    </div>

                    <h3 className="text-sm font-bold text-slate-900">
                      Ready to Register?
                    </h3>
                  </div>

                  <p className="mb-5 text-xs leading-5 text-slate-500">
                    Review your property information before submitting.
                    You can manage rooms and tenants after registration.
                  </p>

                  {submitError && (
                    <div
                      role="alert"
                      className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-600"
                    >
                      <AlertCircle size={15} className="mt-0.5 shrink-0" />
                      {submitError}
                    </div>
                  )}

                  {successMessage && (
                    <div
                      role="status"
                      className="mb-4 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-700"
                    >
                      <CircleCheck size={15} className="mt-0.5 shrink-0" />
                      {successMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-4 text-xs font-bold text-white shadow-lg shadow-blue-500/15 transition hover:-translate-y-0.5 hover:shadow-blue-500/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Registering Property...
                      </>
                    ) : (
                      <>
                        <Plus size={17} />
                        Register Property
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  <Link
                    to="/owner/dashboard"
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-100 bg-white py-3 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <X size={15} />
                    Cancel
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </form>

        {/* Footer */}
        <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-blue-100 py-6 text-[10px] text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} PGManager. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            Property Management System
          </p>
        </footer>
      </div>
    </div>
  );
}

export default AddProperties;