import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  Building2,
  BedDouble,
  Layers3,
  MapPin,
  Plus,
  ArrowLeft,
  ArrowRight,
  Check,
  AlertCircle,
  Loader2,
  Home,
  DoorOpen,
  RefreshCw,
  ShieldCheck,
  Hash,
  IndianRupee,
  Save,
  Clock,
  CircleCheck,
  Trash2,
  PencilLine,
} from "lucide-react";

const PROPERTIES_API = "http://localhost:3000/api/owner/properties";
const ROOMS_API = "http://localhost:3000/api/owner/rooms";

const inputClass =
  "w-full rounded-xl border border-blue-100 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70";

const labelClass =
  "mb-2 block text-xs font-semibold tracking-wide text-slate-600";

const getFloorName = (floorNumber) => {
  if (floorNumber === 0) return "Ground Floor";

  const suffix =
    floorNumber === 1
      ? "st"
      : floorNumber === 2
      ? "nd"
      : floorNumber === 3
      ? "rd"
      : "th";

  return `${floorNumber}${suffix} Floor`;
};

const createRoom = (room = {}) => ({
  roomNumber: room.roomNumber ?? "",
  totalBeds:
    room.totalBeds === null || room.totalBeds === undefined
      ? ""
      : String(room.totalBeds),
  rentPerMonth:
    room.rentPerMonth === null || room.rentPerMonth === undefined
      ? ""
      : String(room.rentPerMonth),
});

const createFloor = (floorNumber, savedFloor = null) => {
  const rooms = (savedFloor?.rooms || []).map(createRoom);

  return {
    floorNumber,
    floorName: savedFloor?.floorName || getFloorName(floorNumber),
    roomCount: rooms.length,
    rooms,
  };
};

const createFloors = (totalFloors, savedFloors = []) =>
  Array.from({ length: totalFloors }, (_, index) => {
    const savedFloor = savedFloors.find(
      (floor) => Number(floor.floorNumber) === index
    );

    return createFloor(index, savedFloor);
  });

function RoomsBeds() {
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState("");
  const [floors, setFloors] = useState([]);

  const [loadingProperties, setLoadingProperties] = useState(true);
  const [loadingConfiguration, setLoadingConfiguration] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [hasSavedConfiguration, setHasSavedConfiguration] = useState(false);

  const [pageError, setPageError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [configurationStatus, setConfigurationStatus] = useState(
    "in_progress"
  );

  // Load owner's properties.
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoadingProperties(true);
        setPageError("");

        const response = await axios.get(PROPERTIES_API, {
          withCredentials: true,
          timeout: 30000,
        });

        const propertyList =
          response.data?.properties ||
          response.data?.data?.properties ||
          response.data?.data ||
          response.data;

        if (!Array.isArray(propertyList)) {
          throw new Error("Unable to read your properties.");
        }

        setProperties(propertyList);
      } catch (error) {
        if (error.response?.status === 401) {
          navigate("/login", { replace: true });
          return;
        }

        setPageError(
          error.response?.data?.message ||
            error.message ||
            "Unable to load your properties."
        );
      } finally {
        setLoadingProperties(false);
      }
    };

    fetchProperties();
  }, [navigate]);

  const selectedProperty = useMemo(
    () =>
      properties.find(
        (property) => String(property._id) === String(selectedPropertyId)
      ) || null,
    [properties, selectedPropertyId]
  );

  const totalFloorsRequired = Number(selectedProperty?.totalFloors || 0);
  const totalRoomsRequired = Number(selectedProperty?.totalRooms || 0);
  const totalBedsRequired = Number(selectedProperty?.totalBeds || 0);

  const totalRoomsAssigned = useMemo(
    () => floors.reduce((total, floor) => total + floor.rooms.length, 0),
    [floors]
  );

  const roomsWithNumbers = useMemo(
    () =>
      floors.reduce(
        (total, floor) =>
          total +
          floor.rooms.filter((room) => room.roomNumber.trim() !== "").length,
        0
      ),
    [floors]
  );

  const totalBedsAssigned = useMemo(
    () =>
      floors.reduce(
        (total, floor) =>
          total +
          floor.rooms.reduce(
            (sum, room) => sum + (Number(room.totalBeds) || 0),
            0
          ),
        0
      ),
    [floors]
  );

  const roomsWithBeds = useMemo(
    () =>
      floors.reduce(
        (total, floor) =>
          total +
          floor.rooms.filter(
            (room) => room.totalBeds !== "" && Number(room.totalBeds) > 0
          ).length,
        0
      ),
    [floors]
  );

  const roomsWithRent = useMemo(
    () =>
      floors.reduce(
        (total, floor) =>
          total +
          floor.rooms.filter(
            (room) =>
              room.rentPerMonth !== "" && Number(room.rentPerMonth) > 0
          ).length,
        0
      ),
    [floors]
  );

  // Total rent = number of beds × rent per bed.
  const totalMonthlyRent = useMemo(
    () =>
      floors.reduce(
        (total, floor) =>
          total +
          floor.rooms.reduce(
            (sum, room) =>
              sum +
              (Number(room.totalBeds) || 0) *
                (Number(room.rentPerMonth) || 0),
            0
          ),
        0
      ),
    [floors]
  );

  const completedRooms =
    roomsWithNumbers === totalRoomsRequired &&
    totalRoomsAssigned === totalRoomsRequired;

  const completedBeds =
    totalBedsAssigned === totalBedsRequired &&
    roomsWithBeds === totalRoomsAssigned;

  const completedRent =
    roomsWithRent === totalRoomsAssigned && totalRoomsAssigned > 0;

  // Load saved configuration for selected property.
  const updateSelectedProperty = async (propertyId) => {
    setSelectedPropertyId(propertyId);
    setSubmitError("");
    setSuccessMessage("");
    setConfigurationStatus("in_progress");
    setHasSavedConfiguration(false);

    const property = properties.find(
      (item) => String(item._id) === String(propertyId)
    );

    if (!property) {
      setFloors([]);
      return;
    }

    setLoadingConfiguration(true);

    try {
      const response = await axios.get(
        `${ROOMS_API}/property/${propertyId}`,
        {
          withCredentials: true,
          timeout: 30000,
        }
      );

      const configuration = response.data?.configuration;

      setHasSavedConfiguration(Boolean(configuration?._id));

      setFloors(
        createFloors(
          Number(property.totalFloors),
          configuration?.floors || []
        )
      );

      setConfigurationStatus(
        configuration?.configurationStatus || "in_progress"
      );
    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/login", { replace: true });
        return;
      }

      if (error.response?.status === 404) {
        setFloors(createFloors(Number(property.totalFloors)));
        setHasSavedConfiguration(false);
        setConfigurationStatus("in_progress");
        setSubmitError("");
      } else {
        setFloors(createFloors(Number(property.totalFloors)));
        setSubmitError(
          error.response?.data?.message ||
            "Unable to load previous configuration."
        );
      }
    } finally {
      setLoadingConfiguration(false);
    }
  };

  // Change the number of room entries on a floor.
  const updateFloorRoomCount = (floorIndex, value) => {
    const roomCount = value === "" ? 0 : Number(value);

    if (
      !Number.isInteger(roomCount) ||
      roomCount < 0 ||
      roomCount > totalRoomsRequired
    ) {
      return;
    }

    const otherRooms = floors.reduce(
      (total, floor, index) =>
        total + (index === floorIndex ? 0 : floor.rooms.length),
      0
    );

    if (otherRooms + roomCount > totalRoomsRequired) {
      setSubmitError(
        `Your property has only ${totalRoomsRequired} registered rooms.`
      );
      return;
    }

    const currentFloor = floors[floorIndex];

    if (roomCount < currentFloor.rooms.length) {
      const confirmed = window.confirm(
        `Reducing the room count will remove ${
          currentFloor.rooms.length - roomCount
        } room entr${currentFloor.rooms.length - roomCount === 1 ? "y" : "ies"} from this floor. Continue?`
      );

      if (!confirmed) return;
    }

    setFloors((previous) =>
      previous.map((floor, index) => {
        if (index !== floorIndex) return floor;

        const rooms = [...floor.rooms];

        if (roomCount > rooms.length) {
          while (rooms.length < roomCount) {
            rooms.push(createRoom());
          }
        } else {
          rooms.length = roomCount;
        }

        return {
          ...floor,
          roomCount,
          rooms,
        };
      })
    );

    setSubmitError("");
    setSuccessMessage("");
  };

  // Update an individual room field.
  const updateRoom = (floorIndex, roomIndex, field, value) => {
    setFloors((previous) =>
      previous.map((floor, currentFloorIndex) => {
        if (currentFloorIndex !== floorIndex) return floor;

        return {
          ...floor,
          rooms: floor.rooms.map((room, currentRoomIndex) =>
            currentRoomIndex === roomIndex
              ? { ...room, [field]: value }
              : room
          ),
        };
      })
    );

    setSubmitError("");
    setSuccessMessage("");
  };

  // Validate only fields the owner has entered.
  const validateConfiguration = () => {
    if (!selectedProperty) {
      setSubmitError("Please select a property.");
      return false;
    }

    if (floors.length !== totalFloorsRequired) {
      setSubmitError("Invalid floor configuration.");
      return false;
    }

    if (totalRoomsAssigned > totalRoomsRequired) {
      setSubmitError(
        `You cannot add more than ${totalRoomsRequired} rooms.`
      );
      return false;
    }

    if (totalBedsAssigned > totalBedsRequired) {
      setSubmitError(
        `Your property has a maximum capacity of ${totalBedsRequired} beds.`
      );
      return false;
    }

    const roomNumbers = [];

    for (const floor of floors) {
      for (const room of floor.rooms) {
        const roomNumber = room.roomNumber.trim();

        if (roomNumber) {
          roomNumbers.push(roomNumber.toLowerCase());
        }

        if (room.totalBeds !== "") {
          if (
            !Number.isInteger(Number(room.totalBeds)) ||
            Number(room.totalBeds) < 1
          ) {
            setSubmitError(
              `Enter a valid bed count for room ${
                roomNumber || "(unnamed)"
              }.`
            );
            return false;
          }
        }

        if (room.rentPerMonth !== "") {
          if (
            !Number.isFinite(Number(room.rentPerMonth)) ||
            Number(room.rentPerMonth) <= 0
          ) {
            setSubmitError(
              `Enter a valid per-bed rent for room ${
                roomNumber || "(unnamed)"
              }.`
            );
            return false;
          }
        }
      }
    }

    if (new Set(roomNumbers).size !== roomNumbers.length) {
      setSubmitError("Room numbers must be unique.");
      return false;
    }

    return true;
  };

  // Save partial or complete configuration.
  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitError("");
    setSuccessMessage("");

    if (submitting || deleting || loadingConfiguration) return;

    if (!validateConfiguration()) return;

    const payload = {
      propertyId: selectedProperty._id,

      floors: floors.map((floor) => ({
        floorNumber: floor.floorNumber,
        floorName: floor.floorName,

        rooms: floor.rooms.map((room) => ({
          roomNumber: room.roomNumber.trim(),
          totalBeds:
            room.totalBeds === "" ? null : Number(room.totalBeds),
          rentPerMonth:
            room.rentPerMonth === "" ? null : Number(room.rentPerMonth),
        })),
      })),
    };

    try {
      setSubmitting(true);

      const response = await axios.post(ROOMS_API, payload, {
        withCredentials: true,
        timeout: 30000,
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.data?.success) {
        const savedConfiguration = response.data.configuration;

        setHasSavedConfiguration(Boolean(savedConfiguration?._id));

        setConfigurationStatus(
          savedConfiguration?.configurationStatus || "in_progress"
        );

        setSuccessMessage(
          response.data.message ||
            "Your progress has been saved successfully."
        );
      } else {
        setSubmitError(
          response.data?.message || "Unable to save configuration."
        );
      }
    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/login", { replace: true });
        return;
      }

      setSubmitError(
        error.response?.data?.message ||
          "Something went wrong while saving. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Delete the complete saved room configuration.
  const handleDeleteConfiguration = async () => {
    if (!selectedProperty || !hasSavedConfiguration) return;
    if (deleting || submitting) return;

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete the complete room configuration for "${selectedProperty.propertyName}"?\n\nThis will remove all saved floors, rooms, bed details and rent details for this property. This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setSubmitError("");
      setSuccessMessage("");

      const response = await axios.delete(
        `${ROOMS_API}/property/${selectedPropertyId}`,
        {
          withCredentials: true,
          timeout: 30000,
        }
      );

      if (response.data?.success === false) {
        throw new Error(
          response.data?.message || "Unable to delete configuration."
        );
      }

      setFloors(createFloors(totalFloorsRequired));
      setHasSavedConfiguration(false);
      setConfigurationStatus("in_progress");

      setSuccessMessage(
        response.data?.message ||
          "The complete room configuration has been deleted successfully."
      );
    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/login", { replace: true });
        return;
      }

      setSubmitError(
        error.response?.data?.message ||
          error.message ||
          "Unable to delete the room configuration. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };

  // Reset only the current screen values. Does not delete database data.
  const resetConfiguration = () => {
    if (!selectedProperty) return;

    if (
      !window.confirm(
        "Reset all room entries on this screen? Saved information will remain in the database until you save the changes."
      )
    ) {
      return;
    }

    setFloors(createFloors(totalFloorsRequired));
    setSubmitError("");
    setSuccessMessage("");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F4FAFF] text-slate-800">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-sky-300/20 blur-[120px]" />
        <div className="absolute -left-40 top-1/2 h-96 w-96 rounded-full bg-blue-300/20 blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 h-72 w-72 rounded-full bg-indigo-200/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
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
              <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(37,99,235,0.4)]" />

              <span className="text-[10px] font-bold tracking-[2px] text-blue-600">
                PROPERTY CONFIGURATION
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Rooms &{" "}
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent">
                Beds Management
              </span>
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Configure rooms, beds and rent at your own pace. Save your
              progress and continue whenever you are ready.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-[0_8px_30px_rgba(37,99,235,0.06)]">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-blue-600">
              <Layers3 size={19} />
            </div>

            <div>
              <p className="text-xs font-bold text-blue-700">
                PROGRESSIVE SETUP
              </p>
              <p className="mt-1 text-[10px] text-slate-500">
                Save and continue later
              </p>
            </div>
          </div>
        </div>

        {/* Information */}
        <div className="mb-7 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 shadow-sm">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
            <AlertCircle size={18} />
          </div>

          <p className="text-xs leading-6 text-slate-600">
            You do not need to enter everything at once. Add room numbers
            first, assign beds later and enter rent per bed whenever you are
            ready. Total monthly rent is calculated using the number of beds
            multiplied by the rent per bed. You can edit any room detail
            whenever required. Your saved information will be loaded when you
            return to this property.
          </p>
        </div>

        {/* Property Selection */}
        <section className="mb-6 rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_8px_30px_rgba(37,99,235,0.05)] sm:p-7">
          <div className="mb-6 flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Building2 size={20} />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                Select Your Property
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Choose the property whose room configuration you want to
                manage.
              </p>
            </div>
          </div>

          {loadingProperties ? (
            <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-sky-50/60 p-5 text-sm text-slate-500">
              <Loader2 size={18} className="animate-spin text-blue-600" />
              Loading your properties...
            </div>
          ) : pageError ? (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
            >
              {pageError}
            </div>
          ) : properties.length === 0 ? (
            <div className="rounded-xl border border-dashed border-blue-200 bg-sky-50/50 p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-500 shadow-sm">
                <Building2 size={28} />
              </div>

              <h3 className="mt-4 text-sm font-bold text-slate-900">
                No Properties Found
              </h3>

              <p className="mt-2 text-xs text-slate-500">
                Register a property before configuring its rooms and beds.
              </p>

              <Link
                to="/owner/properties/add"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-blue-500/30"
              >
                <Plus size={15} />
                Add Property
              </Link>
            </div>
          ) : (
            <>
              <label className={labelClass}>
                Choose Property <span className="text-blue-600">*</span>
              </label>

              <select
                value={selectedPropertyId}
                onChange={(event) =>
                  updateSelectedProperty(event.target.value)
                }
                disabled={loadingConfiguration || submitting || deleting}
                className={inputClass}
              >
                <option value="">Select a registered property</option>

                {properties.map((property) => (
                  <option key={property._id} value={property._id}>
                    {property.propertyName} — {property.city}
                  </option>
                ))}
              </select>
            </>
          )}

          {selectedProperty && (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-blue-100 bg-sky-50/60 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <Layers3 size={15} className="text-blue-500" />
                  <span className="text-[10px] font-medium">Floors</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {totalFloorsRequired}
                </p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-sky-50/60 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <DoorOpen size={15} className="text-blue-500" />
                  <span className="text-[10px] font-medium">
                    Registered Rooms
                  </span>
                </div>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {totalRoomsRequired}
                </p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-sky-50/60 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <BedDouble size={15} className="text-blue-500" />
                  <span className="text-[10px] font-medium">
                    Registered Beds
                  </span>
                </div>
                <p className="mt-2 text-2xl font-bold text-blue-600">
                  {totalBedsRequired}
                </p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-sky-50/60 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <MapPin size={15} className="text-blue-500" />
                  <span className="text-[10px] font-medium">Location</span>
                </div>
                <p className="mt-2 truncate text-sm font-bold text-slate-900">
                  {selectedProperty.city || "Not available"}
                </p>
              </div>
            </div>
          )}
        </section>

        {selectedProperty &&
          (loadingConfiguration ? (
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-blue-100 bg-white p-12 text-sm text-slate-500 shadow-sm">
              <Loader2 size={20} className="animate-spin text-blue-600" />
              Loading your saved room configuration...
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Progress Overview */}
              <section className="mb-6 rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_8px_30px_rgba(37,99,235,0.05)] sm:p-7">
                <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Configuration Progress
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Complete each section whenever convenient.
                    </p>
                  </div>

                  <span
                    className={`inline-flex w-fit items-center gap-2 rounded-lg border px-3 py-2 text-[10px] font-bold ${
                      configurationStatus === "completed"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-amber-200 bg-amber-50 text-amber-700"
                    }`}
                  >
                    {configurationStatus === "completed" ? (
                      <CircleCheck size={14} />
                    ) : (
                      <Clock size={14} />
                    )}
                    {configurationStatus === "completed"
                      ? "CONFIGURATION COMPLETED"
                      : "CONFIGURATION IN PROGRESS"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-blue-100 bg-sky-50/60 p-4">
                    <p className="text-[10px] font-medium text-slate-500">
                      Room Entries
                    </p>
                    <p className="mt-2 text-2xl font-bold text-slate-900">
                      {totalRoomsAssigned}
                      <span className="ml-1 text-sm font-medium text-slate-400">
                        / {totalRoomsRequired}
                      </span>
                    </p>
                    <p className="mt-1 text-[10px] font-medium text-blue-600">
                      {roomsWithNumbers} room numbers entered
                    </p>
                  </div>

                  <div className="rounded-xl border border-blue-100 bg-sky-50/60 p-4">
                    <p className="text-[10px] font-medium text-slate-500">
                      Beds Assigned
                    </p>
                    <p className="mt-2 text-2xl font-bold text-blue-600">
                      {totalBedsAssigned}
                      <span className="ml-1 text-sm font-medium text-slate-400">
                        / {totalBedsRequired}
                      </span>
                    </p>
                    <p className="mt-1 text-[10px] font-medium text-blue-600">
                      {roomsWithBeds} rooms have bed details
                    </p>
                  </div>

                  <div className="rounded-xl border border-blue-100 bg-sky-50/60 p-4">
                    <p className="text-[10px] font-medium text-slate-500">
                      Rent Configured
                    </p>
                    <p className="mt-2 text-2xl font-bold text-slate-900">
                      {roomsWithRent}
                      <span className="ml-1 text-sm font-medium text-slate-400">
                        / {totalRoomsAssigned}
                      </span>
                    </p>
                    <p className="mt-1 text-[10px] font-medium text-blue-600">
                      Rooms with per-bed rent entered
                    </p>
                  </div>

                  <div className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-sky-100/70 p-4">
                    <p className="text-[10px] font-medium text-slate-600">
                      Total Monthly Rent
                    </p>
                    <p className="mt-2 flex items-center text-2xl font-bold text-blue-700">
                      <IndianRupee size={19} />
                      {totalMonthlyRent.toLocaleString("en-IN")}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      Total beds × rent per bed
                    </p>
                  </div>
                </div>

                {/* Progress checklist */}
                <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                  {[
                    {
                      title: "Room Numbers",
                      done: completedRooms,
                      description: `${roomsWithNumbers} of ${totalRoomsRequired} entered`,
                    },
                    {
                      title: "Bed Allocation",
                      done: completedBeds,
                      description: `${roomsWithBeds} rooms configured`,
                    },
                    {
                      title: "Monthly Rent",
                      done: completedRent,
                      description: `${roomsWithRent} rooms configured`,
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center gap-3 rounded-xl border border-blue-100 bg-sky-50/50 p-3"
                    >
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          item.done
                            ? "bg-emerald-100 text-emerald-600"
                            : "bg-amber-100 text-amber-600"
                        }`}
                      >
                        {item.done ? (
                          <Check size={16} />
                        ) : (
                          <Clock size={16} />
                        )}
                      </div>

                      <div>
                        <p className="text-xs font-bold text-slate-800">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Floor Configuration */}
              <div className="mb-6 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Layers3 size={19} />
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Floor-wise Room Configuration
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      All room details are editable. Changes are saved when
                      you click Save Progress.
                    </p>
                  </div>
                </div>

                {floors.map((floor, floorIndex) => (
                  <section
                    key={floor.floorNumber}
                    className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_8px_30px_rgba(37,99,235,0.05)]"
                  >
                    <div className="flex flex-col justify-between gap-4 border-b border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50/70 p-5 sm:flex-row sm:items-center sm:px-7">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                          <Home size={20} />
                        </div>

                        <div>
                          <h3 className="text-sm font-bold text-slate-900">
                            {floor.floorName}
                          </h3>
                          <p className="mt-1 text-[10px] text-slate-500">
                            Floor {floor.floorNumber + 1} of{" "}
                            {totalFloorsRequired}
                          </p>
                        </div>
                      </div>

                      <div className="w-full sm:w-52">
                        <label className="mb-1.5 block text-[10px] font-semibold text-slate-600">
                          Number of Rooms
                        </label>

                        <input
                          type="number"
                          min="0"
                          max={totalRoomsRequired}
                          step="1"
                          value={floor.roomCount}
                          onChange={(event) =>
                            updateFloorRoomCount(
                              floorIndex,
                              event.target.value
                            )
                          }
                          disabled={submitting || deleting}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="p-5 sm:p-7">
                      {floor.rooms.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-blue-200 bg-sky-50/40 p-8 text-center">
                          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm">
                            <DoorOpen size={23} />
                          </div>
                          <p className="mt-3 text-xs font-semibold text-slate-600">
                            No room entries yet
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            Enter the number of rooms above to begin.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {floor.rooms.map((room, roomIndex) => (
                            <div
                              key={`${floor.floorNumber}-${roomIndex}`}
                              className="rounded-xl border border-blue-100 bg-[#FAFCFF] p-4 transition hover:border-blue-200 hover:shadow-sm"
                            >
                              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                    <DoorOpen size={16} />
                                  </div>
                                  <h4 className="text-xs font-bold text-slate-800">
                                    Room Entry {roomIndex + 1}
                                  </h4>
                                </div>

                                <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-[9px] font-bold tracking-wider text-blue-700">
                                  <PencilLine size={11} />
                                  EDITABLE
                                </span>
                              </div>

                              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                <div>
                                  <label className={labelClass}>
                                    Room Number
                                  </label>

                                  <div className="relative">
                                    <Hash
                                      size={15}
                                      className="absolute left-4 top-3.5 text-slate-400"
                                    />
                                    <input
                                      type="text"
                                      value={room.roomNumber}
                                      onChange={(event) =>
                                        updateRoom(
                                          floorIndex,
                                          roomIndex,
                                          "roomNumber",
                                          event.target.value
                                        )
                                      }
                                      placeholder="e.g. 101"
                                      maxLength={20}
                                      disabled={submitting || deleting}
                                      className={`${inputClass} pl-10`}
                                    />
                                  </div>
                                </div>

                                <div>
                                  <label className={labelClass}>
                                    Number of Beds
                                  </label>

                                  <div className="relative">
                                    <BedDouble
                                      size={15}
                                      className="absolute left-4 top-3.5 text-slate-400"
                                    />
                                    <input
                                      type="number"
                                      min="1"
                                      step="1"
                                      value={room.totalBeds}
                                      onChange={(event) =>
                                        updateRoom(
                                          floorIndex,
                                          roomIndex,
                                          "totalBeds",
                                          event.target.value
                                        )
                                      }
                                      placeholder="Enter number of beds"
                                      disabled={submitting || deleting}
                                      className={`${inputClass} pl-10`}
                                    />
                                  </div>
                                </div>

                                <div>
                                  <label className={labelClass}>
                                    Monthly Rent Per Bed (₹)
                                  </label>

                                  <div className="relative">
                                    <IndianRupee
                                      size={15}
                                      className="absolute left-4 top-3.5 text-blue-500"
                                    />
                                    <input
                                      type="number"
                                      min="1"
                                      step="1"
                                      value={room.rentPerMonth}
                                      onChange={(event) =>
                                        updateRoom(
                                          floorIndex,
                                          roomIndex,
                                          "rentPerMonth",
                                          event.target.value
                                        )
                                      }
                                      placeholder="Enter rent per bed"
                                      disabled={submitting || deleting}
                                      className={`${inputClass} pl-10`}
                                    />
                                  </div>
                                </div>
                              </div>

                              {/* Room rent calculation */}
                              <div className="mt-4 flex flex-col justify-between gap-2 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50/70 p-3 sm:flex-row sm:items-center">
                                <span className="text-[10px] text-slate-600">
                                  Room Monthly Rent: {room.totalBeds || 0} beds
                                  × ₹
                                  {Number(
                                    room.rentPerMonth || 0
                                  ).toLocaleString("en-IN")}
                                </span>

                                <span className="flex items-center text-sm font-bold text-blue-700">
                                  <IndianRupee size={14} />
                                  {(
                                    (Number(room.totalBeds) || 0) *
                                    (Number(room.rentPerMonth) || 0)
                                  ).toLocaleString("en-IN")}
                                </span>
                              </div>

                              {/* Room completion indicators */}
                              <div className="mt-4 flex flex-wrap gap-2">
                                <span
                                  className={`rounded-lg px-2.5 py-1.5 text-[9px] font-semibold ${
                                    room.roomNumber
                                      ? "bg-emerald-50 text-emerald-700"
                                      : "bg-slate-100 text-slate-500"
                                  }`}
                                >
                                  {room.roomNumber
                                    ? "✓ Number"
                                    : "○ Number pending"}
                                </span>

                                <span
                                  className={`rounded-lg px-2.5 py-1.5 text-[9px] font-semibold ${
                                    room.totalBeds !== ""
                                      ? "bg-emerald-50 text-emerald-700"
                                      : "bg-slate-100 text-slate-500"
                                  }`}
                                >
                                  {room.totalBeds !== ""
                                    ? "✓ Beds"
                                    : "○ Beds pending"}
                                </span>

                                <span
                                  className={`rounded-lg px-2.5 py-1.5 text-[9px] font-semibold ${
                                    room.rentPerMonth !== ""
                                      ? "bg-emerald-50 text-emerald-700"
                                      : "bg-slate-100 text-slate-500"
                                  }`}
                                >
                                  {room.rentPerMonth !== ""
                                    ? "✓ Rent per bed"
                                    : "○ Rent pending"}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {floor.rooms.length > 0 && (
                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/60 p-3">
                            <span className="text-[10px] text-slate-500">
                              Beds on this floor
                            </span>
                            <span className="text-sm font-bold text-blue-700">
                              {floor.rooms.reduce(
                                (sum, room) =>
                                  sum + (Number(room.totalBeds) || 0),
                                0
                              )}
                            </span>
                          </div>

                          <div className="flex items-center justify-between rounded-xl border border-sky-100 bg-sky-50/60 p-3">
                            <span className="text-[10px] text-slate-500">
                              Rent per bed entered
                            </span>
                            <span className="flex items-center text-sm font-bold text-blue-700">
                              <IndianRupee size={14} />
                              {floor.rooms
                                .reduce(
                                  (sum, room) =>
                                    sum +
                                    (Number(room.rentPerMonth) || 0),
                                  0
                                )
                                .toLocaleString("en-IN")}
                            </span>
                          </div>

                          <div className="flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50/60 p-3">
                            <span className="text-[10px] text-slate-500">
                              Total floor monthly rent
                            </span>
                            <span className="flex items-center text-sm font-bold text-emerald-700">
                              <IndianRupee size={14} />
                              {floor.rooms
                                .reduce(
                                  (sum, room) =>
                                    sum +
                                    (Number(room.totalBeds) || 0) *
                                      (Number(room.rentPerMonth) || 0),
                                  0
                                )
                                .toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </section>
                ))}
              </div>

              {/* Messages */}
              {submitError && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700"
                >
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  {submitError}
                </div>
              )}

              {successMessage && (
                <div
                  role="status"
                  className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-700"
                >
                  <Check size={17} className="mt-0.5 shrink-0" />
                  {successMessage}
                </div>
              )}

              {/* Save and Delete Section */}
              <section className="rounded-2xl border border-blue-200 bg-gradient-to-br from-white via-blue-50/70 to-sky-100/60 p-5 shadow-[0_12px_35px_rgba(37,99,235,0.07)] sm:p-7">
                <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck
                        size={19}
                        className="text-emerald-600"
                      />
                      <h3 className="text-sm font-bold text-slate-900">
                        Manage Room Configuration
                      </h3>
                    </div>

                    <p className="mt-2 max-w-xl text-xs leading-5 text-slate-600">
                      Edit any room details and save your changes. You can
                      also permanently delete the complete saved configuration
                      for this property.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-3 text-[10px] font-semibold">
                      <span className="text-blue-700">
                        {totalRoomsAssigned} room entries
                      </span>
                      <span className="text-blue-700">
                        {totalBedsAssigned} beds assigned
                      </span>
                      <span className="text-blue-700">
                        ₹{totalMonthlyRent.toLocaleString("en-IN")} total
                        monthly rent
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button
                      type="button"
                      onClick={resetConfiguration}
                      disabled={submitting || deleting}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-4 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <RefreshCw size={15} />
                      Reset
                    </button>

                    {hasSavedConfiguration && (
                      <button
                        type="button"
                        onClick={handleDeleteConfiguration}
                        disabled={submitting || deleting}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-xs font-bold text-red-600 transition hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deleting ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Deleting...
                          </>
                        ) : (
                          <>
                            <Trash2 size={16} />
                            Delete Configuration
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="submit"
                      disabled={submitting || loadingConfiguration || deleting}
                      className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-7 py-4 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 size={17} className="animate-spin" />
                          Saving Progress...
                        </>
                      ) : (
                        <>
                          <Save size={17} />
                          Save Progress
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </section>
            </form>
          ))}

        <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-blue-100 py-6 text-[10px] text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} PGManager. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            Progressive Rooms & Beds Management
          </p>
        </footer>
      </div>
    </div>
  );
}

export default RoomsBeds;