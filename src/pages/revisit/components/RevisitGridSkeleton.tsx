import { Grid, Skeleton } from "@chakra-ui/react";

const RevisitGridSkeleton = () => {
  return (
    <Grid
      py={4}
      gap={6}
      minH={"80vh"}
      w={"full"}
      templateColumns={{
        base: "repeat(1,1fr)",
        md: "repeat(2,1fr)",
        lg: "repeat(2,1fr)",
        xl: "repeat(3,1fr)",
      }}
    >
      {Array.from({ length: 6 }).map((_, i) => {
        return (
          <Skeleton height={{ base: 200, md: "auto" }} w={"full"} key={i} />
        );
      })}
    </Grid>
  );
};

export default RevisitGridSkeleton;
