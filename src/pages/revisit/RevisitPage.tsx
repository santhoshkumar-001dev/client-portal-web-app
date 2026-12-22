
/* eslint-disable react-refresh/only-export-components */

import { Box, Grid } from "@chakra-ui/react";
import { motion } from "motion/react";
import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

import type { RevisitDataType } from "@/types/alltypes.types";

import RequestRevisitModal from "./modals/RequestRevisitModal";
import AcceptRevisitModal from "./modals/AcceptRevisitModal";
import RejectRevisitModal from "./modals/RejectRevisitModal";
import CancelRevisitModal from "./modals/CancelRevisitModal";

import VisitCard from "./components/VisitCard";
import RevisitEmpty from "./components/RevisitEmpty";
import RevisitGridSkeleton from "./components/RevisitGridSkeleton";
import ReVisitPageHeader from "./components/ReVisitPageHeader";

// ================= LOCAL TYPES =================

type RevisitActiveModalStateType =
  | null
  | { type: "request" }
  | { type: "accept"; data: RevisitDataType }
  | { type: "reject"; data: RevisitDataType }
  | { type: "cancel"; data: RevisitDataType };

interface RevisitContextType {
  remainingRevisits: number | undefined;
  setActiveModalState: Dispatch<
    SetStateAction<RevisitActiveModalStateType>
  >;
  revisitData: RevisitDataType[];
  setRevisitData: Dispatch<SetStateAction<RevisitDataType[]>>;
  loading: boolean;
}

const RevisitContext = createContext<RevisitContextType | null>(null);

const MotionGrid = motion.create(Grid);

// ================= MAIN COMPONENT =================

const RevisitPage = () => {
  const [revisitData, setRevisitData] = useState<RevisitDataType[]>([]);
  const [loading] = useState(false);

  const [activeModalState, setActiveModalState] =
    useState<RevisitActiveModalStateType>(null);

  // Temporary static value until API integration.
  const remainingRevisits = 0;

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
        w="full"
        h="full"
        overflow="auto"
        display="flex"
        flexDir="column"
        gap={4}
      >
        <ReVisitPageHeader />

        {loading ? (
          <RevisitGridSkeleton />
        ) : revisitData.length > 0 ? (
          <MotionGrid
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2,
              duration: 0.5,
              ease: "easeInOut",
            }}
            py={4}
            gap={6}
            templateColumns={{
              base: "repeat(1,1fr)",
              md: "repeat(2,1fr)",
              lg: "repeat(2,1fr)",
              xl: "repeat(3,1fr)",
            }}
          >
            {revisitData.map((visit) => (
              <VisitCard visit={visit} key={visit.id} />
            ))}
          </MotionGrid>
        ) : (
          <RevisitEmpty />
        )}

        {activeModalState?.type === "request" && (
          <RequestRevisitModal
            closeModal={() => setActiveModalState(null)}
          />
        )}

        {activeModalState?.type === "accept" && (
          <AcceptRevisitModal
            data={activeModalState.data}
            closeModal={() => setActiveModalState(null)}
          />
        )}

        {activeModalState?.type === "reject" && (
          <RejectRevisitModal
            data={activeModalState.data}
            closeModal={() => setActiveModalState(null)}
          />
        )}

        {activeModalState?.type === "cancel" && (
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

// ================= CONTEXT HOOK =================

export const useRevisitContext = () => {
  const context = useContext(RevisitContext);

  if (!context) {
    throw new Error("useRevisitContext must be used inside RevisitPage");
  }

  return context;
};
