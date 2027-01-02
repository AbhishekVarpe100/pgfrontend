import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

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
  Plus,
  Search,
  RefreshCw,
  SlidersHorizontal,
  ArrowUpDown,
  Utensils,
  Snowflake,
  WashingMachine,
  Dumbbell,
  Cctv,
  Sofa,
  Zap,
  Droplets,
  Bath,
  Home,
  Sparkles,
  LayoutGrid,
  Building,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader2,
  ChevronDown,
  CalendarDays,
  Layers3,
  MapPinned,
  X,
  Filter,
  Pencil,
  Trash2,
  Save,
  AlertTriangle,
} from "lucide-react";

const API_URL = "http://localhost:3000/api/owner/properties";

// --------------------------------------------------
// PROPERTY TYPES
// --------------------------------------------------

const propertyTypes = [
  "All Types",
  "Boys PG",
  "Girls PG",
  "Co-living",
  "Hostel",
];

// --------------------------------------------------
// INDIAN STATES
// --------------------------------------------------

const indianStates = [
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

// --------------------------------------------------
// FOOD TYPE OPTIONS
// --------------------------------------------------

const foodTypeOptions = [
  {
    value: "Not Available",
    label: "Not Available",
  },
  {
    value: "Vegetarian",
    label: "Vegetarian",
  },
  {
    value: "Non-Vegetarian",
    label: "Non-Vegetarian",
  },
  {
    value: "Both",
    label: "Both Vegetarian & Non-Vegetarian",
  },
];

// --------------------------------------------------
// AMENITIES
// --------------------------------------------------

const amenityOptions = [
  "Wi-Fi",
  "Parking",
  "CCTV",
  "Security",
  "AC",
  "Washing Machine",
  "Food",
  "Attached Bathroom",
  "Common Kitchen",
  "Gym",
  "Power Backup",
  "Water Supply",
  "Furnished",
];

const amenityIcons = {
  "Wi-Fi": Wifi,
  Parking: Car,
  CCTV: Cctv,
  Security: ShieldCheck,
  AC: Snowflake,
  "Washing Machine": WashingMachine,
  Food: Utensils,
  "Attached Bathroom": Bath,
  "Common Kitchen": Home,
  Gym: Dumbbell,
  "Power Backup": Zap,
  "Water Supply": Droplets,
  Furnished: Sofa,
};

// --------------------------------------------------
// INITIAL EDIT FORM
// --------------------------------------------------

const initialForm = {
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
  totalFloors: 1,
  totalRooms: 1,
  totalBeds: 1,
  foodIncluded: false,
  foodType: "Not Available",
  amenities: [],
};

function AllProperties() {
  const navigate = useNavigate();

  // --------------------------------------------------
  // MAIN STATE
  // --------------------------------------------------

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Search and filters
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All Types");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  // Edit modal
  const [editingProperty, setEditingProperty] = useState(null);
  const [editForm, setEditForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState("");

  // Delete modal
  const [deletingProperty, setDeletingProperty] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Success message
  const [successMessage, setSuccessMessage] = useState("");

  // --------------------------------------------------
  // FETCH PROPERTIES
  // --------------------------------------------------

  const fetchProperties = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const response = await axios.get(API_URL, {
          withCredentials: true,
          timeout: 30000,
        });

        if (response.data?.success) {
          const propertyData =
            response.data.properties ||
            response.data.data?.properties ||
            response.data.data ||
            [];

          setProperties(
            Array.isArray(propertyData) ? propertyData : []
          );
        } else {
          setError(
            response.data?.message ||
              "Unable to fetch properties."
          );
        }
      } catch (err) {
        if (err.response?.status === 401) {
          navigate("/login", { replace: true });
          return;
        }

        setError(
          err.response?.data?.message ||
            "Unable to load properties. Please try again."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [navigate]
  );

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  // --------------------------------------------------
  // SEARCH, FILTER AND SORT
  // --------------------------------------------------

  const filteredProperties = useMemo(() => {
    let result = [...properties];

    const search = searchTerm.trim().toLowerCase();

    if (search) {
      result = result.filter((property) => {
        const searchableText = [
          property.propertyName,
          property.propertyType,
          property.city,
          property.state,
          property.address,
          property.landmark,
          property.contactPerson,
          property.contactNumber,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(search);
      });
    }

    if (selectedType !== "All Types") {
      result = result.filter(
        (property) => property.propertyType === selectedType
      );
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return (
            new Date(a.createdAt || 0) -
            new Date(b.createdAt || 0)
          );

        case "name":
          return (a.propertyName || "").localeCompare(
            b.propertyName || ""
          );

        case "rooms":
          return (
            Number(b.totalRooms || 0) -
            Number(a.totalRooms || 0)
          );

        case "beds":
          return (
            Number(b.totalBeds || 0) -
            Number(a.totalBeds || 0)
          );

        default:
          return (
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
          );
      }
    });

    return result;
  }, [properties, searchTerm, selectedType, sortBy]);

  // --------------------------------------------------
  // STATISTICS
  // --------------------------------------------------

  const statistics = useMemo(
    () => ({
      totalProperties: properties.length,

      totalRooms: properties.reduce(
        (total, property) =>
          total + Number(property.totalRooms || 0),
        0
      ),

      totalBeds: properties.reduce(
        (total, property) =>
          total + Number(property.totalBeds || 0),
        0
      ),

      foodAvailable: properties.filter(
        (property) => property.foodIncluded === true
      ).length,
    }),
    [properties]
  );

  // --------------------------------------------------
  // CLEAR FILTERS
  // --------------------------------------------------

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedType("All Types");
    setSortBy("newest");
  };

  // --------------------------------------------------
  // HELPERS
  // --------------------------------------------------

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getInitials = (name = "") =>
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") || "PG";

  const showSuccess = (message) => {
    setSuccessMessage(message);

    window.setTimeout(() => {
      setSuccessMessage("");
    }, 3500);
  };

  // --------------------------------------------------
  // OPEN EDIT MODAL
  // --------------------------------------------------

  const openEditModal = (property) => {
    setEditingProperty(property);
    setEditError("");

    setEditForm({
      propertyName: property.propertyName || "",
      propertyType: property.propertyType || "Boys PG",
      description: property.description || "",
      address: property.address || "",
      landmark: property.landmark || "",
      city: property.city || "",
      state: property.state || "",
      pincode: property.pincode || "",
      contactPerson: property.contactPerson || "",
      contactNumber: property.contactNumber || "",
      totalFloors: property.totalFloors ?? 1,
      totalRooms: property.totalRooms ?? 1,
      totalBeds: property.totalBeds ?? 1,
      foodIncluded: property.foodIncluded === true,
      foodType: property.foodIncluded
        ? property.foodType || "Not Available"
        : "Not Available",
      amenities: Array.isArray(property.amenities)
        ? property.amenities
        : [],
    });
  };

  const closeEditModal = () => {
    if (saving) return;

    setEditingProperty(null);
    setEditForm(initialForm);
    setEditError("");
  };

  // --------------------------------------------------
  // EDIT FORM CHANGE
  // --------------------------------------------------

  const handleEditChange = (event) => {
    const { name, value } = event.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // --------------------------------------------------
  // FOOD AVAILABILITY CHANGE
  // --------------------------------------------------

  const handleFoodAvailabilityChange = (available) => {
    setEditForm((previous) => ({
      ...previous,
      foodIncluded: available,
      foodType: available
        ? previous.foodType === "Not Available"
          ? ""
          : previous.foodType
        : "Not Available",
    }));
  };

  // --------------------------------------------------
  // AMENITY TOGGLE
  // --------------------------------------------------

  const toggleAmenity = (amenity) => {
    setEditForm((previous) => ({
      ...previous,
      amenities: previous.amenities.includes(amenity)
        ? previous.amenities.filter((item) => item !== amenity)
        : [...previous.amenities, amenity],
    }));
  };

  // --------------------------------------------------
  // UPDATE PROPERTY
  // --------------------------------------------------

  const handleUpdateProperty = async (event) => {
    event.preventDefault();

    if (!editingProperty?._id) {
      setEditError("Property ID is missing.");
      return;
    }

    if (
      !editForm.propertyName.trim() ||
      !editForm.address.trim() ||
      !editForm.city.trim() ||
      !editForm.state.trim() ||
      !editForm.contactPerson.trim() ||
      !editForm.contactNumber.trim() ||
      !editForm.pincode.trim()
    ) {
      setEditError("Please complete all required fields.");
      return;
    }

    if (editForm.foodIncluded && !editForm.foodType) {
      setEditError("Please select a food type.");
      return;
    }

    const numericFields = [
      "totalFloors",
      "totalRooms",
      "totalBeds",
    ];

    for (const field of numericFields) {
      const value = Number(editForm[field]);

      if (!Number.isInteger(value) || value < 0) {
        setEditError(
          `${field.replace("total", "Total ")} must be a valid non-negative whole number.`
        );
        return;
      }
    }

    try {
      setSaving(true);
      setEditError("");

      const payload = {
        ...editForm,

        propertyName: editForm.propertyName.trim(),
        address: editForm.address.trim(),
        landmark: editForm.landmark.trim(),
        city: editForm.city.trim(),
        state: editForm.state.trim(),
        pincode: editForm.pincode.trim(),
        contactPerson: editForm.contactPerson.trim(),
        contactNumber: editForm.contactNumber.trim(),

        totalFloors: Number(editForm.totalFloors),
        totalRooms: Number(editForm.totalRooms),
        totalBeds: Number(editForm.totalBeds),

        foodIncluded: Boolean(editForm.foodIncluded),

        foodType: editForm.foodIncluded
          ? editForm.foodType
          : "Not Available",
      };

      const response = await axios.put(
        `${API_URL}/${editingProperty._id}`,
        payload,
        {
          withCredentials: true,
          timeout: 30000,
        }
      );

      if (!response.data?.success) {
        throw new Error(
          response.data?.message ||
            "Unable to update property."
        );
      }

      const updatedProperty = response.data.property;

      setProperties((previous) =>
        previous.map((property) =>
          property._id === editingProperty._id
            ? updatedProperty || {
                ...property,
                ...payload,
              }
            : property
        )
      );

      setEditingProperty(null);
      setEditForm(initialForm);

      showSuccess("Property updated successfully.");
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login", { replace: true });
        return;
      }

      setEditError(
        err.response?.data?.message ||
          err.message ||
          "Unable to update property. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // --------------------------------------------------
  // OPEN DELETE MODAL
  // --------------------------------------------------

  const openDeleteModal = (property) => {
    setDeletingProperty(property);
    setDeleteError("");
  };

  const closeDeleteModal = () => {
    if (deleting) return;

    setDeletingProperty(null);
    setDeleteError("");
  };

  // --------------------------------------------------
  // DELETE PROPERTY
  // --------------------------------------------------

  const handleDeleteProperty = async () => {
    if (!deletingProperty?._id) {
      setDeleteError("Property ID is missing.");
      return;
    }

    try {
      setDeleting(true);
      setDeleteError("");

      const response = await axios.delete(
        `${API_URL}/${deletingProperty._id}`,
        {
          withCredentials: true,
          timeout: 30000,
        }
      );

      if (!response.data?.success) {
        throw new Error(
          response.data?.message ||
            "Unable to delete property."
        );
      }

      setProperties((previous) =>
        previous.filter(
          (property) =>
            property._id !== deletingProperty._id
        )
      );

      setDeletingProperty(null);

      showSuccess("Property deleted successfully.");
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login", { replace: true });
        return;
      }

      setDeleteError(
        err.response?.data?.message ||
          err.message ||
          "Unable to delete property. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };

  // --------------------------------------------------
  // REUSABLE INPUT CLASSES
  // --------------------------------------------------

  const inputClass =
    "w-full rounded-xl border border-blue-100 bg-white px-4 py-3 text-xs text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-[10px] font-bold uppercase tracking-wider text-slate-500";

  const selectClass =
    `${inputClass} appearance-none cursor-pointer pr-10`;

  // --------------------------------------------------
  // STAT CARD
  // --------------------------------------------------

  const StatCard = ({
    icon: Icon,
    title,
    value,
    subtitle,
    color,
  }) => (
    <div className="group relative overflow-hidden rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_8px_30px_rgba(37,99,235,0.045)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_35px_rgba(37,99,235,0.09)]">
      <div
        className={`absolute -right-8 -top-8 h-28 w-28 rounded-full ${color.glow} opacity-40 blur-3xl transition duration-300 group-hover:opacity-60`}
      />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-slate-500">
            {title}
          </p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {Number(value || 0).toLocaleString("en-IN")}
          </p>

          <p className="mt-2 text-[10px] text-slate-500">
            {subtitle}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${color.border} ${color.background} ${color.text}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );

  // --------------------------------------------------
  // PROPERTY CARD
  // --------------------------------------------------

  const PropertyCard = ({ property }) => {
    const amenities = Array.isArray(property.amenities)
      ? property.amenities
      : [];

    const isFoodAvailable = property.foodIncluded === true;

    return (
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_8px_30px_rgba(37,99,235,0.045)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_40px_rgba(37,99,235,0.09)]">
        <div className="h-[3px] w-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 opacity-80" />

        {/* Header */}
        <div className="border-b border-blue-50 p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-100 text-sm font-bold text-blue-700">
                {getInitials(property.propertyName)}
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-slate-900 transition group-hover:text-blue-700">
                  {property.propertyName || "Unnamed Property"}
                </h3>

                <p className="mt-1 text-[10px] text-slate-500">
                  {property.propertyType || "Property"}
                </p>
              </div>
            </div>

            <span className="shrink-0 rounded-lg border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[9px] font-bold text-emerald-700">
              ACTIVE
            </span>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <MapPin
              size={14}
              className="shrink-0 text-blue-500"
            />

            <p className="truncate text-xs text-slate-500">
              {[property.city, property.state]
                .filter(Boolean)
                .join(", ") || "Location not specified"}
            </p>
          </div>
        </div>

        {/* Capacity */}
        <div className="grid grid-cols-2 gap-3 p-5">
          <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3">
            <div className="flex items-center gap-2 text-slate-500">
              <Building2 size={14} className="text-blue-600" />

              <span className="text-[10px] font-medium">
                Total Rooms
              </span>
            </div>

            <p className="mt-2 text-2xl font-bold text-slate-900">
              {Number(property.totalRooms || 0).toLocaleString("en-IN")}
            </p>
          </div>

          <div className="rounded-xl border border-sky-100 bg-sky-50/80 p-3">
            <div className="flex items-center gap-2 text-slate-500">
              <BedDouble size={14} className="text-sky-600" />

              <span className="text-[10px] font-medium">
                Total Beds
              </span>
            </div>

            <p className="mt-2 text-2xl font-bold text-sky-700">
              {Number(property.totalBeds || 0).toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="flex-1 space-y-4 px-5 pb-5">
          <div className="flex items-start gap-3">
            <Layers3
              size={15}
              className="mt-0.5 shrink-0 text-blue-500"
            />

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Floors
              </p>

              <p className="mt-1 text-xs text-slate-700">
                {property.totalFloors || 0} Floors
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPinned
              size={15}
              className="mt-0.5 shrink-0 text-sky-600"
            />

            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Full Address
              </p>

              <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-600">
                {property.address || "Address not provided"}

                {property.landmark && (
                  <span className="text-slate-500">
                    {" "}• Near {property.landmark}
                  </span>
                )}
              </p>

              {property.pincode && (
                <p className="mt-1 text-[10px] text-slate-400">
                  PIN: {property.pincode}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <UserRound
              size={15}
              className="mt-0.5 shrink-0 text-blue-500"
            />

            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Contact Person
              </p>

              <p className="mt-1 truncate text-xs text-slate-700">
                {property.contactPerson || "Not provided"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone
              size={15}
              className="mt-0.5 shrink-0 text-sky-600"
            />

            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Contact Number
              </p>

              <p className="mt-1 text-xs text-slate-700">
                {property.contactNumber || "Not provided"}
              </p>
            </div>
          </div>

          {/* Food */}
          <div className="rounded-xl border border-blue-100 bg-[#F7FBFF] p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Utensils size={15} className="text-blue-600" />

                <span className="text-[11px] font-semibold text-slate-700">
                  Food Services
                </span>
              </div>

              {isFoodAvailable ? (
                <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                  <CheckCircle2 size={13} />
                  Available
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                  <XCircle size={13} />
                  Not Available
                </span>
              )}
            </div>

            {isFoodAvailable && (
              <p className="mt-2 text-[10px] font-medium text-blue-600">
                {property.foodType || "Food type not specified"}
              </p>
            )}
          </div>

          {/* Amenities */}
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Amenities
              </p>

              <span className="text-[10px] font-semibold text-blue-600">
                {amenities.length} Available
              </span>
            </div>

            {amenities.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {amenities.slice(0, 5).map((amenity) => {
                  const Icon = amenityIcons[amenity] || Sparkles;

                  return (
                    <span
                      key={amenity}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50/70 px-2 py-1.5 text-[9px] font-medium text-blue-700"
                    >
                      <Icon size={11} />
                      {amenity}
                    </span>
                  );
                })}

                {amenities.length > 5 && (
                  <span className="rounded-lg border border-sky-100 bg-sky-50 px-2 py-1.5 text-[9px] font-semibold text-sky-700">
                    +{amenities.length - 5} More
                  </span>
                )}
              </div>
            ) : (
              <p className="text-[10px] text-slate-400">
                No amenities added.
              </p>
            )}
          </div>
        </div>

        {/* Date */}
        <div className="flex items-center justify-between gap-3 border-t border-blue-50 bg-[#F8FBFF] px-5 py-4">
          <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
            <CalendarDays size={13} className="text-blue-500" />
            Added {formatDate(property.createdAt)}
          </div>

          <span className="flex items-center gap-1 text-[10px] font-semibold text-blue-600">
            <ShieldCheck size={13} />
            Owner Property
          </span>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 border-t border-blue-50 p-4">
          <button
            type="button"
            onClick={() => openEditModal(property)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-3 text-xs font-bold text-blue-700 transition hover:border-blue-300 hover:bg-blue-100"
          >
            <Pencil size={14} />
            Edit Property
          </button>

          <button
            type="button"
            onClick={() => openDeleteModal(property)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-3 text-xs font-bold text-red-600 transition hover:border-red-200 hover:bg-red-100"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </article>
    );
  };

  // --------------------------------------------------
  // LOADING CARD
  // --------------------------------------------------

  const LoadingCard = () => (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
      <div className="h-[3px] bg-blue-100" />

      <div className="space-y-5 p-5">
        <div className="flex gap-3">
          <div className="h-12 w-12 rounded-xl bg-blue-100" />

          <div className="flex-1 space-y-2">
            <div className="h-3 w-3/4 rounded bg-slate-200" />
            <div className="h-2 w-1/2 rounded bg-slate-100" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="h-20 rounded-xl bg-blue-50" />
          <div className="h-20 rounded-xl bg-sky-50" />
        </div>

        <div className="h-3 w-full rounded bg-slate-100" />
        <div className="h-3 w-4/5 rounded bg-slate-100" />
        <div className="h-16 rounded-xl bg-blue-50" />
      </div>
    </div>
  );

  // --------------------------------------------------
  // PAGE UI
  // --------------------------------------------------

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F4FAFF] text-slate-800">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-sky-200/40 blur-[120px]" />
        <div className="absolute -left-40 top-1/2 h-96 w-96 rounded-full bg-blue-200/30 blur-[120px]" />
        <div className="absolute right-1/3 top-1/3 h-72 w-72 rounded-full bg-cyan-100/50 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">

        {/* Success Toast */}
        {successMessage && (
          <div
            role="status"
            className="fixed right-5 top-5 z-[100] flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-5 py-4 text-xs font-semibold text-emerald-700 shadow-[0_12px_35px_rgba(16,185,129,0.12)]"
          >
            <CheckCircle2 size={18} className="text-emerald-500" />
            {successMessage}
          </div>
        )}

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <Link
              to="/owner/dashboard"
              className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-blue-700"
            >
              <ArrowUpDown size={14} className="rotate-90" />
              Back to Dashboard
            </Link>

            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(37,99,235,0.35)]" />

              <span className="text-[10px] font-bold tracking-[2px] text-blue-600">
                PROPERTY MANAGEMENT SYSTEM
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              All{" "}
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 bg-clip-text text-transparent">
                Properties
              </span>
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Monitor, edit and manage all your registered PG and hostel properties.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => fetchProperties(true)}
              disabled={refreshing || loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-3 text-xs font-semibold text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              to="/owner/properties/add"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/15 transition hover:-translate-y-0.5 hover:shadow-blue-500/25"
            >
              <Plus size={17} />
              Add Property
            </Link>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={Building2}
            title="Total Properties"
            value={statistics.totalProperties}
            subtitle="Registered properties"
            color={{
              text: "text-blue-600",
              border: "border-blue-100",
              background: "bg-blue-50",
              glow: "bg-blue-200",
            }}
          />

          <StatCard
            icon={Building}
            title="Total Rooms"
            value={statistics.totalRooms}
            subtitle="Across all properties"
            color={{
              text: "text-sky-600",
              border: "border-sky-100",
              background: "bg-sky-50",
              glow: "bg-sky-200",
            }}
          />

          <StatCard
            icon={BedDouble}
            title="Total Beds"
            value={statistics.totalBeds}
            subtitle="Total accommodation capacity"
            color={{
              text: "text-violet-600",
              border: "border-violet-100",
              background: "bg-violet-50",
              glow: "bg-violet-200",
            }}
          />

          <StatCard
            icon={Utensils}
            title="Food Available"
            value={statistics.foodAvailable}
            subtitle="Properties providing meals"
            color={{
              text: "text-emerald-600",
              border: "border-emerald-100",
              background: "bg-emerald-50",
              glow: "bg-emerald-200",
            }}
          />
        </div>

        {/* Search and Filters */}
        <section className="mb-7 rounded-2xl border border-blue-100 bg-white p-4 shadow-[0_8px_30px_rgba(37,99,235,0.045)] sm:p-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
            <div className="relative min-w-0 flex-1">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search property name, city, address, contact..."
                className="w-full rounded-xl border border-blue-100 bg-[#F8FBFF] py-3.5 pl-11 pr-11 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-600"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowFilters((previous) => !previous)}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold transition ${
                showFilters
                  ? "border-blue-200 bg-blue-50 text-blue-700"
                  : "border-blue-100 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50"
              }`}
            >
              <SlidersHorizontal size={15} />
              Filters

              <ChevronDown
                size={14}
                className={`transition ${showFilters ? "rotate-180" : ""}`}
              />
            </button>

            <div className="relative min-w-0 xl:w-52">
              <ArrowUpDown
                size={14}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-blue-500"
              />

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="w-full appearance-none rounded-xl border border-blue-100 bg-[#F8FBFF] py-3.5 pl-10 pr-9 text-xs text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Property Name</option>
                <option value="rooms">Most Rooms</option>
                <option value="beds">Most Beds</option>
              </select>

              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-blue-100 pt-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Property Type
                </label>

                <div className="relative">
                  <Filter
                    size={14}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-blue-500"
                  />

                  <select
                    value={selectedType}
                    onChange={(event) =>
                      setSelectedType(event.target.value)
                    }
                    className="w-full appearance-none rounded-xl border border-blue-100 bg-[#F8FBFF] py-3 pl-10 pr-9 text-xs text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                  >
                    {propertyTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs font-semibold text-red-600 transition hover:border-red-200 hover:bg-red-100"
                >
                  <X size={14} />
                  Clear Filters
                </button>
              </div>
            </div>
          )}

          {/* Result Count */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-blue-50 pt-4">
            <p className="text-[11px] text-slate-500">
              Showing{" "}
              <span className="font-bold text-blue-600">
                {filteredProperties.length}
              </span>{" "}
              of{" "}
              <span className="font-bold text-slate-800">
                {properties.length}
              </span>{" "}
              properties
            </p>

            {(searchTerm || selectedType !== "All Types") && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[10px] font-semibold text-blue-600 transition hover:text-blue-800"
              >
                Reset search and filters
              </button>
            )}
          </div>
        </section>

        {/* Error */}
        {error && !loading && (
          <div className="mb-7 rounded-2xl border border-red-100 bg-red-50 p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <AlertCircle
                  size={20}
                  className="mt-0.5 shrink-0 text-red-500"
                />

                <div>
                  <p className="text-sm font-bold text-red-700">
                    Unable to Load Properties
                  </p>

                  <p className="mt-1 text-xs text-red-600/80">
                    {error}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => fetchProperties(true)}
                disabled={refreshing}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
              >
                <RefreshCw
                  size={14}
                  className={refreshing ? "animate-spin" : ""}
                />
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <LoadingCard key={index} />
            ))}
          </div>
        )}

        {/* Properties */}
        {!loading &&
          !error &&
          filteredProperties.length > 0 && (
            <>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <LayoutGrid
                    size={17}
                    className="text-blue-600"
                  />

                  <h2 className="text-sm font-bold text-slate-900">
                    Your Properties
                  </h2>
                </div>

                <span className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-700">
                  {filteredProperties.length} RECORDS
                </span>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property._id || property.id}
                    property={property}
                  />
                ))}
              </div>
            </>
          )}

        {/* No Properties */}
        {!loading &&
          !error &&
          properties.length === 0 && (
            <div className="rounded-2xl border border-dashed border-blue-200 bg-white px-5 py-16 text-center shadow-sm">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-100 text-blue-600">
                <Building2 size={35} />
              </div>

              <h2 className="mt-6 text-xl font-bold text-slate-900">
                No Properties Registered Yet
              </h2>

              <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-slate-500">
                Register your first PG or hostel property to start
                managing rooms, beds, tenants and daily operations.
              </p>

              <Link
                to="/owner/properties/add"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3.5 text-xs font-bold text-white shadow-lg shadow-blue-500/15 transition hover:-translate-y-0.5 hover:shadow-blue-500/25"
              >
                <Plus size={16} />
                Register Your First Property
              </Link>
            </div>
          )}

        {/* No Search Results */}
        {!loading &&
          !error &&
          properties.length > 0 &&
          filteredProperties.length === 0 && (
            <div className="rounded-2xl border border-dashed border-blue-200 bg-white px-5 py-16 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 text-sky-600">
                <Search size={28} />
              </div>

              <h2 className="mt-5 text-lg font-bold text-slate-900">
                No Matching Properties Found
              </h2>

              <p className="mt-2 text-xs text-slate-500">
                Try another search term or change your property filters.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 rounded-xl border border-blue-200 bg-blue-50 px-5 py-3 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                Clear Search & Filters
              </button>
            </div>
          )}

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

      {/* =================================================
          EDIT PROPERTY MODAL
      ================================================= */}

      {editingProperty && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-slate-900/40 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeEditModal();
            }
          }}
        >
          <div className="my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_25px_80px_rgba(15,45,90,0.18)]">

            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-blue-100 bg-gradient-to-r from-white via-blue-50/70 to-sky-50/70 px-5 py-5 sm:px-7">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-blue-600">
                  <Pencil size={13} />
                  PROPERTY CONFIGURATION
                </div>

                <h2 className="mt-2 text-lg font-bold text-slate-900 sm:text-xl">
                  Edit{" "}
                  <span className="text-blue-600">
                    Property Details
                  </span>
                </h2>

                <p className="mt-1 text-[11px] text-slate-500">
                  Update the information for{" "}
                  {editingProperty.propertyName}.
                </p>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                disabled={saving}
                aria-label="Close edit modal"
                className="rounded-xl border border-blue-100 bg-white p-2.5 text-slate-500 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUpdateProperty}>
              <div className="max-h-[70vh] space-y-7 overflow-y-auto p-5 sm:p-7">

                {/* Edit Error */}
                {editError && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-xs text-red-700">
                    <AlertCircle
                      size={16}
                      className="mt-0.5 shrink-0"
                    />
                    {editError}
                  </div>
                )}

                {/* Basic Information */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Building2
                      size={16}
                      className="text-blue-600"
                    />

                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Basic Information
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        Property Name *
                      </label>

                      <input
                        name="propertyName"
                        value={editForm.propertyName}
                        onChange={handleEditChange}
                        className={inputClass}
                        placeholder="Enter property name"
                        required
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Property Type *
                      </label>

                      <select
                        name="propertyType"
                        value={editForm.propertyType}
                        onChange={handleEditChange}
                        className={selectClass}
                        required
                      >
                        {propertyTypes
                          .filter((type) => type !== "All Types")
                          .map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>
                        Description
                      </label>

                      <textarea
                        name="description"
                        value={editForm.description}
                        onChange={handleEditChange}
                        rows={3}
                        className={`${inputClass} resize-y`}
                        placeholder="Describe your property..."
                      />
                    </div>
                  </div>
                </section>

                {/* Location Details */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <MapPin
                      size={16}
                      className="text-blue-600"
                    />

                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Location Details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className={labelClass}>
                        Full Address *
                      </label>

                      <textarea
                        name="address"
                        value={editForm.address}
                        onChange={handleEditChange}
                        rows={2}
                        className={`${inputClass} resize-y`}
                        placeholder="Enter full property address"
                        required
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Landmark
                      </label>

                      <input
                        name="landmark"
                        value={editForm.landmark}
                        onChange={handleEditChange}
                        className={inputClass}
                        placeholder="Nearby landmark"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        City *
                      </label>

                      <input
                        name="city"
                        value={editForm.city}
                        onChange={handleEditChange}
                        className={inputClass}
                        placeholder="Enter city"
                        required
                      />
                    </div>

                    {/* STATE DROPDOWN */}
                    <div>
                      <label className={labelClass}>
                        State *
                      </label>

                      <div className="relative">
                        <select
                          name="state"
                          value={editForm.state}
                          onChange={handleEditChange}
                          className={selectClass}
                          required
                        >
                          <option value="" disabled>
                            Select state
                          </option>

                          {indianStates.map((state) => (
                            <option
                              key={state}
                              value={state}
                            >
                              {state}
                            </option>
                          ))}
                        </select>

                        <ChevronDown
                          size={15}
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>
                        PIN Code *
                      </label>

                      <input
                        name="pincode"
                        value={editForm.pincode}
                        onChange={handleEditChange}
                        className={inputClass}
                        placeholder="Enter PIN code"
                        inputMode="numeric"
                        required
                      />
                    </div>
                  </div>
                </section>

                {/* Property Capacity */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <BedDouble
                      size={16}
                      className="text-blue-600"
                    />

                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Property Capacity
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className={labelClass}>
                        Total Floors
                      </label>

                      <input
                        type="number"
                        min="0"
                        name="totalFloors"
                        value={editForm.totalFloors}
                        onChange={handleEditChange}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Total Rooms
                      </label>

                      <input
                        type="number"
                        min="0"
                        name="totalRooms"
                        value={editForm.totalRooms}
                        onChange={handleEditChange}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Total Beds
                      </label>

                      <input
                        type="number"
                        min="0"
                        name="totalBeds"
                        value={editForm.totalBeds}
                        onChange={handleEditChange}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </section>

                {/* Contact Information */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Phone
                      size={16}
                      className="text-blue-600"
                    />

                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Contact Information
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        Contact Person *
                      </label>

                      <input
                        name="contactPerson"
                        value={editForm.contactPerson}
                        onChange={handleEditChange}
                        className={inputClass}
                        placeholder="Contact person's name"
                        required
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Contact Number *
                      </label>

                      <input
                        name="contactNumber"
                        value={editForm.contactNumber}
                        onChange={handleEditChange}
                        className={inputClass}
                        placeholder="Contact number"
                        inputMode="tel"
                        required
                      />
                    </div>
                  </div>
                </section>

                {/* Food Services */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Utensils
                      size={16}
                      className="text-blue-600"
                    />

                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Food Services
                    </h3>
                  </div>

                  <div className="rounded-xl border border-blue-100 bg-[#F8FBFF] p-4">
                    <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Is food available?
                    </p>

                    {/* YES / NO RADIO OPTIONS */}
                    <div className="flex flex-wrap gap-3">
                      <label
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-3 text-xs font-semibold transition ${
                          editForm.foodIncluded
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-blue-100 bg-white text-slate-500 hover:border-blue-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="foodIncluded"
                          checked={editForm.foodIncluded === true}
                          onChange={() =>
                            handleFoodAvailabilityChange(true)
                          }
                          className="accent-emerald-500"
                        />

                        Yes
                      </label>

                      <label
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-3 text-xs font-semibold transition ${
                          !editForm.foodIncluded
                            ? "border-red-200 bg-red-50 text-red-600"
                            : "border-blue-100 bg-white text-slate-500 hover:border-blue-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="foodIncluded"
                          checked={editForm.foodIncluded === false}
                          onChange={() =>
                            handleFoodAvailabilityChange(false)
                          }
                          className="accent-red-500"
                        />

                        No
                      </label>
                    </div>

                    {/* FOOD TYPE DROPDOWN */}
                    {editForm.foodIncluded && (
                      <div className="mt-4">
                        <label className={labelClass}>
                          Food Type *
                        </label>

                        <div className="relative">
                          <select
                            name="foodType"
                            value={editForm.foodType}
                            onChange={handleEditChange}
                            className={selectClass}
                            required
                          >
                            <option value="" disabled>
                              Select food type
                            </option>

                            {foodTypeOptions.map((option) => (
                              <option
                                key={option.value}
                                value={option.value}
                              >
                                {option.label}
                              </option>
                            ))}
                          </select>

                          <ChevronDown
                            size={15}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-blue-500"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </section>

                {/* Amenities */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Sparkles
                      size={16}
                      className="text-blue-600"
                    />

                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Amenities
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {amenityOptions.map((amenity) => {
                      const Icon =
                        amenityIcons[amenity] || Sparkles;

                      const selected =
                        editForm.amenities.includes(amenity);

                      return (
                        <button
                          type="button"
                          key={amenity}
                          onClick={() => toggleAmenity(amenity)}
                          className={`flex items-center gap-2 rounded-xl border px-3 py-3 text-left text-[10px] font-semibold transition ${
                            selected
                              ? "border-blue-200 bg-blue-50 text-blue-700"
                              : "border-slate-100 bg-white text-slate-500 hover:border-blue-200 hover:bg-blue-50/50"
                          }`}
                        >
                          <Icon size={14} />

                          <span>{amenity}</span>

                          {selected && (
                            <CheckCircle2
                              size={13}
                              className="ml-auto shrink-0 text-blue-600"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-col-reverse gap-3 border-t border-blue-100 bg-[#F8FBFF] p-5 sm:flex-row sm:justify-end sm:px-7">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={saving}
                  className="rounded-xl border border-blue-100 bg-white px-6 py-3 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-7 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/15 transition hover:-translate-y-0.5 hover:shadow-blue-500/25 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <Loader2
                        size={15}
                        className="animate-spin"
                      />
                      Saving Changes...
                    </>
                  ) : (
                    <>
                      <Save size={15} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================
          DELETE CONFIRMATION MODAL
      ================================================= */}

      {deletingProperty && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDeleteModal();
            }
          }}
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-red-100 bg-white shadow-[0_25px_70px_rgba(15,45,90,0.18)]">
            <div className="h-[3px] bg-gradient-to-r from-red-500 via-orange-400 to-rose-300" />

            <div className="p-6 sm:p-7">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-red-100 bg-red-50 text-red-500">
                <AlertTriangle size={29} />
              </div>

              <h2 className="mt-5 text-center text-lg font-bold text-slate-900">
                Delete Property?
              </h2>

              <p className="mt-3 text-center text-xs leading-6 text-slate-500">
                Are you sure you want to delete{" "}
                <span className="font-bold text-red-600">
                  {deletingProperty.propertyName}
                </span>
                ? This property will no longer appear in your active
                property list.
              </p>

              <p className="mt-3 rounded-xl border border-amber-100 bg-amber-50 p-3 text-center text-[10px] leading-5 text-amber-700">
                This action permanently deletes the property from the database. This action cannot be undone.
              </p>

              {deleteError && (
                <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-xs text-red-600">
                  {deleteError}
                </div>
              )}

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={closeDeleteModal}
                  disabled={deleting}
                  className="rounded-xl border border-blue-100 bg-white px-4 py-3 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleDeleteProperty}
                  disabled={deleting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 px-4 py-3 text-xs font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {deleting ? (
                    <>
                      <Loader2
                        size={14}
                        className="animate-spin"
                      />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 size={14} />
                      Delete Property
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AllProperties;