import { format, fromUnixTime } from "date-fns";
import toast from "react-hot-toast";
import type {
  ApplicantDataType,
  CoApplicantDataType,
  CostSheetType,
  ProjectCostDataMap,
} from "./crmTypes";
import type { RevisitDataType } from "@/types/alltypes.types";

export interface BACKEND_VISIT_KEYS {
  bookingId: string;
  clientName: string;
  token: string;
  createdAt: string;
  createdBy: string;
  createdBySoftware: string;
  visitDate: string;
  visitTime: string;
  visitRemarks: string;
  status: string;
  visitNo: number | string;
  unitNo: string;

  cancelledOn?: string | null;
  cancelledBy?: string | null;
  cancelledReason?: string | null;

  rejectedBy?: string | null;
  rejectedOn?: string | null;
  rejectedReason?: string | null;

  reScheduledVisitDate?: string | null;
  reScheduledVisitDateTime?: string | null;
  reScheduledVisitTime?: string | null;
  rescheduledBy?: string | null;
  rescheduledOn?: string | null;
  rescheduledRemarks?: string | null;

  completedBy?: string | null;
  completedOn?: string | null;
  completedReason?: string | null;
}

export const colorPalette = [
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
  "orange",
  "pink",
  "teal",
  "cyan",
  "gray",
];
export const pickPalette = (name: string) => {
  const index = name.charCodeAt(0) % colorPalette.length;
  return colorPalette[index];
};

export const filterParams = {
  comparator: (
    filterLocalDateAtMidnight: Date,
    cellValue: string | null | undefined,
  ): number => {
    if (!cellValue) return -1;

    const dateParts = cellValue.split("-");

    if (dateParts.length !== 3) return -1;

    const cellDate = new Date(
      Number(dateParts[0]),
      Number(dateParts[1]) - 1,
      Number(dateParts[2]),
    );

    if (Number.isNaN(cellDate.getTime())) return -1;

    if (filterLocalDateAtMidnight.getTime() === cellDate.getTime()) {
      return 0;
    }

    if (cellDate < filterLocalDateAtMidnight) {
      return -1;
    }

    if (cellDate > filterLocalDateAtMidnight) {
      return 1;
    }

    return 0;
  },

  inRangeFloatingFilterDateFormat: "Do MMM YYYY",
};

interface TimeStamp {
  seconds: number;
  nanoseconds: number;
}

export function timeStampToDate(timeStamp: TimeStamp, type: string): string {
  try {
    const date = fromUnixTime(timeStamp?.seconds);

    if (type === "date") {
      return format(date, "dd-MM-yyyy");
    }

    if (type === "datetime") {
      return format(date, "dd-MM-yyyy, hh:mm a");
    }

    return "NA";
  } catch {
    return "NA";
  }
}

export const validateForm = (form: HTMLFormElement): boolean => {
  try {
    let isValid = true;

    Array.from(form.elements).forEach((element: Element) => {
      if (
        element instanceof HTMLInputElement ||
        element instanceof HTMLSelectElement ||
        element instanceof HTMLTextAreaElement
      ) {
        const htmlElement = element as
          | HTMLInputElement
          | HTMLSelectElement
          | HTMLTextAreaElement; // type cast the element

        if (htmlElement?.required && !htmlElement.value) {
          isValid = false;
          if (htmlElement.type === "file") {
            const fileInput = document.getElementById(
              `${htmlElement.id}`,
            ) as HTMLElement;
            fileInput.classList.add("border-red-600");
          } else {
            htmlElement.classList.add("border-red-600");
          }
        } else {
          if (htmlElement.type === "file") {
            const fileInput = document.getElementById(
              `${htmlElement.id}`,
            ) as HTMLElement;
            fileInput.classList.remove("border-red-600");
          } else {
            htmlElement.classList.remove("border-red-600");
          }
        }
      }
    });

    return isValid;
  } catch (err) {
    console.log("err: ", err);
    return false;
  }
};

export const costData = (project: string): ProjectCostDataMap | undefined => {
  if (project === "Crown") {
    return {
      basic: {
        __UnitOriginalPrice: "Original sqft Price",
        __UnitDiscountedPrice: "Discounted Sqft Price",
        __UnitBuiltupArea: "Area",

        // __UnitAllInclusiveCost: "All Inclusive Cost",
        __UnitAllInclusiveCost: "Basic Cost",
        __UnitKitchenSlabCost: "Kitchen Slab Cost",
        __UnitFloorRaiseCost: "Floor Raise Charges",
        __UnitPrivateTerrace: "Private Terrace Charges",
        __UnitAllotmentCost: "Allotment Charges",
        __UnitPlcCost: "PLC Charges",
        __UnitBikeParkingCost: "Bike Parking Charges",
        __UnitRawFlatValue: "Total Flat Value",
        __UnitGSTCost: "GST",
        __UnitAgreementValue: "Agreement Value (Total Flat Value + GST)",

        __UnitCorpusCost: "Corpus Fund @ Rs.25/Sq.Ft",
        __UnitMaintenanceCost: "Maintenance for First Year @ Rs.3/month",
        __UnitRegistration: "Registration Charges",

        __UnitTotalCost: "Total Cost",
        __UnitBookingStatus: "Booking Status",
      },
      internal: {
        __UnitOriginalPrice: "Orginal Price",
        __UnitInternalDiscount: "Internal Discounted Sqft Price",
        __UnitBuiltupArea: "Area",

        __UnitIBasicCost: "Basic Cost",
        __UnitFloorRaiseCost: "Floor Raise Charges",
        __UnitPrivateTerrace: "Private Terrace Charges",
        __UnitInfrastructureCost: "Infrastructure Charges",
        __UnitLegalCost: "Legal & Documentation Charges",
        __UnitTNEBCost: "TNEB, Transformer & Cabling Charges",
        __UnitClubHouseCost: "Clubhouse & Amenities Charges",
        __UnitSTPCost: "STP Charges",
        __UnitMaterialCost: "Material Input Charges",
        __UnitAllotmentCost: "Allotment Charges",
        __UnitPlcCost: "PLC Charges",
        __UnitBikeParkingCost: "Bike Parking Charges",

        __UnitRawFlatValue: "Total Flat Value",
        __UnitGSTCost: "GST",
        __UnitAgreementValue: "Agreement Value (Total Flat Value + GST)",
        __UnitCorpusCost: "Corpus Fund",
        __UnitMaintenanceCost: "Maintenance for First Year @ Rs.3/month",
        __UnitRegistration: "Registration Charges",

        __UnitTotalCost: "Total Cost",
        __UnitBookingStatus: "Booking Status",
      },
    };
  } else if (project === "Greenwood") {
    return {
      basic: {
        __UnitOriginalPrice: "Orginal Price",
        __UnitDiscountedPrice: "Discount Price",

        __UnitAllInclusiveCost: "Inclusive Cost",
        __UnitRawFlatValue: "Flat Value",
        // __UnitFlatFivePercentageCost: "Five Percentage Cost",
        // __UnitFlatTenPercentageCost: "Ten Percentage Cost",
        // __UnitFlatFortyPercentageCost: "Forty Percentage Cost",
        __UnitAgreementValue: "Agreement Value (Total Flat Value + GST)",
        __UnitAllotmentCost: "Allotment Cost",
        __UnitPlcCost: "PLC Cost",
        __UnitGSTCost: "GST",
        __UnitCorpusCost: "Corpus Cost",
        __UnitMaintenanceCost: "Maintenance Cost",
        __UnitRegistration: "Registration Charges",
        __UnitBookingStatus: "Booking Status",
        __UnitTotalCost: "Total Cost",

        // __GstApplied: "GST",
      },
      internal: {
        __UnitOriginalPrice: "Orginal Price",
        __UnitDiscountedPrice: "Discount Price",

        __UnitAllInclusiveCost: "Inclusive Cost",
        __UnitRawFlatValue: "Flat Value",
        // __UnitFlatFivePercentageCost: "Five Percentage Cost",
        // __UnitFlatTenPercentageCost: "Ten Percentage Cost",
        // __UnitFlatFortyPercentageCost: "Forty Percentage Cost",
        __UnitAgreementValue: "Agreement Value (Total Flat Value + GST)",
        __UnitAllotmentCost: "Allotment Cost",
        __UnitPlcCost: "PLC Cost",
        __UnitGSTCost: "GST",
        __UnitCorpusCost: "Corpus Cost",
        __UnitMaintenanceCost: "Maintenance Cost",
        __UnitRegistration: "Registration Charges",
        __UnitBookingStatus: "Booking Status",
        __UnitTotalCost: "Total Cost",

        // __GstApplied: "GST",
      },
    };
  } else if (project === "Square") {
    return {
      basic: {
        __UnitOriginalPrice: "Original Sqft Price",
        __UnitDiscountedPrice: "Discounted Sqft Price",
        __UnitBuiltupArea: "Area",

        __UnitBasicPrice: "Basic Cost",
        __UnitAllotmentCost: "Car Park",
        __UnitOtherCharges: "Other Charges",
        __UnitRawFlatValue: "Total Flat Value",
        __UnitMaterialGst: "Material Input Charges & GST @ 5% ",
        __UnitAgreementValue: "Agreement Value (Total Flat Value + GST)",

        __UnitCorpusCost: "Corpus Fund @ Rs.25/Sq.Ft",
        __UnitMaintenanceCost: "Maintenance Charges @ Rs.3.5/Sq.ft",
        __UnitRegistration: "Registration Charges",

        __UnitTotalCost: "Total Cost",
        __UnitBookingStatus: "Booking Status",
      },
      internal: {
        __UnitOriginalPrice: "Original Sqft Price",
        __UnitInternalDiscount: "Internal Discounted Sqft Price",
        __UnitBuiltupArea: "Area",

        __UnitBasicPrice: "Basic Cost",
        __UnitAllotmentCost: "Car Park",
        __UnitPlcCost: "PLC Charges",
        __UnitInfrastructureCost: "Infrastrucutre & Development Charges",
        __UnitAmenitiesCost: "Amenities Charges",
        __UnitLegalCost: "Legal & Documentation Charges",
        __UnitTNEBCost: "TNEB, Transformer & Cabling Charges",
        __UnitSTPCost: "STP Charges",
        __UnitAdminCost: "Administratoin & Handling Charges",
        __UnitRawFlatValue: "Total Flat Value",
        __UnitMaterialGst: "Material Input Charges & GST @ 5% ",
        __UnitAgreementValue: "Agreement Value (Total Flat Value + GST)",
        __UnitCorpusCost: "Corpus Fund @ Rs.25/Sq.Ft",
        __UnitMaintenanceCost: "Mainteanance Charges @ Rs.3.5/Sq.ft",
        __UnitRegistration: "Registration Charges",

        __UnitTotalCost: "Total Cost",
        __UnitBookingStatus: "Booking Status",
      },
    };
  }
};

export const conversionAppData = (
  data: Partial<ApplicantDataType & CoApplicantDataType & CostSheetType>,
  mapping: Record<string, string>,
) => {
  try {
    const conData = Object.keys(mapping).map((key) => {
      let value = (
        data as Record<string, string | boolean | number | TimeStamp>
      )[key];

      if (value && typeof value === "object" && value.seconds) {
        value = timeStampToDate(value, "date");
      }

      if (key === "__ApplicantName") {
        return {
          name: mapping[key],
          value: data["__ApplicantTitle"] + " " + value || "",
        };
      } else if (key === "__CoApplicantName") {
        return {
          name: mapping[key],
          value: data["__CoApplicantTitle"] + "  " + value || "",
        };
      } else {
        return {
          name: mapping[key],
          value: value || "0",
        };
      }
    });

    return conData;
  } catch {
    return {};
  }
};

export const stringToInputValue = (dateString: string) => {
  const parts = dateString.split("/");
  const year = parseInt(parts[2], 10);
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[0], 10);

  const date = new Date(Date.UTC(year, month, day));

  if (isNaN(date.getTime())) {
    return null;
  }
  return date.toISOString().slice(0, 10);
};

interface TimestampInput {
  seconds: number;
  nanoseconds?: number;
}

export const dateConvertForInput = (
  timestamp: string | TimestampInput | null | undefined,
): string => {
  try {
    if (!timestamp) return "";

    if (typeof timestamp === "string") {
      return timestamp;
    }

    const date = fromUnixTime(timestamp.seconds);
    return format(date, "yyyy-MM-dd");
  } catch {
    return "NA";
  }
};

export const convertToHTMLDateFormat = (dateStr: string) => {
  const [day, month, year] = dateStr.split("-");
  return `${year}-${month}-${day}`;
};

export const emailValidation = (email: string) => {
  try {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  } catch {
    return false;
  }
};

export const validateMobile = (mobile: string) => {
  const regex = /^[0-9]{10}$/;
  return regex.test(mobile);
};

export const isValidAadharNumber = (aadharNumber: string): boolean => {
  const aadharPattern = /^\d{12}$/;
  return aadharPattern.test(aadharNumber);
};

export const validPanCardNumber = (panNo: string): boolean => {
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return panRegex.test(panNo);
};

export const showErrorToast = (err: unknown): void => {
  if (typeof err === "object" && err !== null && "response" in err) {
    const response = err.response;

    if (
      typeof response === "object" &&
      response !== null &&
      "data" in response
    ) {
      const responseData = response.data;

      if (
        typeof responseData === "object" &&
        responseData !== null &&
        "message" in responseData &&
        typeof responseData.message === "string"
      ) {
        toast.error(responseData.message);
        return;
      }
    }
  }

  toast.error("Something went wrong!");
};

export const formatIndianAmt = (amount: number) => {
  if (isNaN(amount)) return amount;

  const isNegative = amount < 0;
  amount = Math.abs(amount);

  const [integerPart, decimalPart] = amount.toString().split(".");

  const lastThree = integerPart.slice(-3);
  const otherNumbers = integerPart.slice(0, -3);
  const formattedInteger =
    otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") +
    (otherNumbers ? "," : "") +
    lastThree;

  const result = decimalPart
    ? `${formattedInteger}.${decimalPart.slice(0, 4)}`
    : formattedInteger;

  return isNegative ? `-${result}` : result;
};

export function dummyFetch<T>(data: T, delay = 2000): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, delay);
  });
}

export const RevisitformatterFunc = (
  data: BACKEND_VISIT_KEYS,
): RevisitDataType => {
  const {
    bookingId,
    clientName,
    token,
    createdAt,
    createdBy,
    createdBySoftware,
    visitDate,
    visitTime,
    visitRemarks,
    status,
    visitNo,
    unitNo,
    // cancelled
    cancelledOn,
    cancelledBy,
    cancelledReason,

    // rejected
    rejectedBy,
    rejectedOn,
    rejectedReason,

    // reScheduled
    reScheduledVisitDate,
    reScheduledVisitDateTime,
    reScheduledVisitTime,
    rescheduledBy,
    rescheduledOn,
    rescheduledRemarks,

    //accepted
    // acceptedBy,
    // acceptedOn,

    completedBy,
    completedOn,
    completedReason,
  } = data;

  const returnData: RevisitDataType = {
    bookingId: bookingId,
    token,
    clientName: clientName,
    createdAt,
    createdBy,
    visitNo,
    unitNo,
    createdBySoftware:
      createdBySoftware.toUpperCase() as RevisitDataType["createdBySoftware"],
    requestedData: {
      date: visitDate,
      time: visitTime,
      remarks: visitRemarks,
    },
    status: (status.charAt(0).toLocaleLowerCase() +
      status.slice(1)) as RevisitDataType["status"],
  };

  if (cancelledOn && cancelledBy && cancelledReason) {
    returnData["cancelledData"] = {
      cancelledAt: cancelledOn,
      cancelledBy: cancelledBy,
      remarks: cancelledReason,
    };
  }

  if (rejectedBy && rejectedOn && rejectedReason) {
    returnData["rejectedData"] = {
      rejectedAt: rejectedOn,
      rejectedBy: rejectedBy,
      remarks: rejectedReason,
    };
  }

  if (
    reScheduledVisitDate &&
    reScheduledVisitDateTime &&
    reScheduledVisitTime &&
    rescheduledBy &&
    rescheduledOn &&
    rescheduledRemarks
  ) {
    returnData["reScheduled"] = {
      rescheduledAt: rescheduledOn,
      rescheduledBy,
      rescheduledRemarks,
      reScheduledVisitDate,
      reScheduledVisitTime,
    };

    if (completedBy && completedOn && completedReason) {
      returnData["completedData"] = {
        completedAt: completedOn,
        completedBy,
        remarks: completedReason,
      };
    }
  }

  return returnData;
};
