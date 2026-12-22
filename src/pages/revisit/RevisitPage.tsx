import { Box, Grid } from "@chakra-ui/react";
import { motion } from "motion/react";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import RequestRevisitModal from "./modals/RequestRevisitModal";
import useFetchingStateHook from "@/hooks/useFetchingStateHook";
import { RevisitformatterFunc, showErrorToast } from "@/utils/HelperFunctions";
import type {
  BACKEND_VISIT_KEYS,
  RevisitActiveModalStateType,
  RevisitDataType,
} from "@/types/revisit";
import VisitCard from "./components/VisitCard";
import AcceptRevisitModal from "./modals/AcceptRevisitModal";
import RejectRevisitModal from "./modals/RejectRevisitModal";
import CancelRevisitModal from "./modals/CancelRevisitModal";
import RevisitEmpty from "./components/RevisitEmpty";
import ErrorPage from "@/lib/errorBoundary/ErrorPage";
import ReVisitPageHeader from "./components/ReVisitPageHeader";
// import { dummyRevisitData } from "@/utils/helperData";
import RevisitGridSkeleton from "./components/RevisitGridSkeleton";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import { useAuth } from "@/hooks/AuthProvider";
import { useBookingData } from "@/hooks/BookingDataProvider";

interface RevisitContextType {
  remainingRevisits: number | undefined;
  setActiveModalState: Dispatch<SetStateAction<RevisitActiveModalStateType>>;
  revisitData: RevisitDataType[];
  setRevisitData: Dispatch<SetStateAction<RevisitDataType[]>>;
  loading: boolean;
}

const RevisitContext = createContext<null | RevisitContextType>(
  {} as RevisitContextType,
);

const MotionGrid = motion.create(Grid);

const RevisitPage = () => {
  //* Contexts
  const { token } = useAuth();
  const { userBookingToken, userBookingData } = useBookingData();
  const { visitRemaining: remainingRevisits } = userBookingData;

  //* Hooks
  const { loading, setLoading, error, setError } = useFetchingStateHook();

  // * States
  const [revisitData, setRevisitData] = useState<RevisitDataType[]>([]);
  const [activeModalState, setActiveModalState] =
    useState<RevisitActiveModalStateType>(null);

  // * Revisit Data Fetcher
  const fetchData = async () => {
    try {
      const response = await customerPortalAxiosInstance.get<
        BACKEND_VISIT_KEYS[]
      >(`/visit/request/${userBookingToken}?auth=${token}`);
      if (response.status == 200) {
        // const data = await dummyFetch(dummyRevisitData, 1500);

        const formattedData: RevisitDataType[] = response.data.map((rd) => {
          return RevisitformatterFunc(rd);
        });
        setRevisitData(formattedData);
      }
    } catch (err) {
      setError(true);
      showErrorToast(err);
    } finally {
      setLoading(false);
    }
  };

  // * Effect For fetching Data
  useEffect(() => {
    fetchData();
  }, []);

  if (error) {
    return <ErrorPage title="Error Occured while fetching Revisit details" />;
  }

  return (
    <RevisitContext.Provider
      value={{
        revisitData,
        setRevisitData,
        remainingRevisits,
        setActiveModalState,
        loading,
      }}
    >
      <Box
        w={"full"}
        h={"full"}
        overflow={"auto"}
        display={"flex"}
        flexDir={"column"}
        gap={"4"}
      >
        <ReVisitPageHeader />
        {loading ? (
          <RevisitGridSkeleton />
        ) : revisitData.length > 0 ? (
          <MotionGrid
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: "easeInOut" }}
            py={4}
            gap={6}
            templateColumns={{
              base: "repeat(1,1fr)",
              md: "repeat(2,1fr)",
              lg: "repeat(2,1fr)",
              xl: "repeat(3,1fr)",
            }}
          >
            {revisitData.map((visit, i) => {
              return <VisitCard visit={visit} key={i} />;
            })}
          </MotionGrid>
        ) : (
          <RevisitEmpty />
        )}

        {activeModalState?.type == "request" && (
          <RequestRevisitModal closeModal={() => setActiveModalState(null)} />
        )}
        {activeModalState?.type == "accept" && (
          <AcceptRevisitModal
            data={activeModalState.data}
            closeModal={() => setActiveModalState(null)}
          />
        )}
        {activeModalState?.type == "reject" && (
          <RejectRevisitModal
            data={activeModalState.data}
            closeModal={() => setActiveModalState(null)}
          />
        )}
        {activeModalState?.type == "cancel" && (
          <CancelRevisitModal
            data={activeModalState.data}
            closeModal={() => setActiveModalState(null)}
          />
        )}
      </Box>
    </RevisitContext.Provider>
  );
};

export default RevisitPage;

export const useRevisitContext = () => {
  return useContext(RevisitContext) as RevisitContextType;
};
