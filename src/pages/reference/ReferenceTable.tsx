import {
Badge,
Box,
TableBody,
TableCell,
TableColumnHeader,
TableHeader,
TableRoot,
TableRow,
Text,
} from "@chakra-ui/react";

import type { CustomerReferral } from "@/types/alltypes.types";

interface ReferenceTableProps {
data: CustomerReferral[];
}

const ReferenceTable = ({ data }: ReferenceTableProps) => {
return (
<Box    w="full"    h="full"    overflowX="auto"    overflowY="auto"    p={2}  >
<TableRoot      size="sm"      w="full"      stickyHeader      variant="outline"      rounded="lg"    >
<TableHeader>
<TableRow>
<TableColumnHeader px={4}>Name\</TableColumnHeader>
<TableColumnHeader px={4}>Phone\</TableColumnHeader>
<TableColumnHeader px={4}>Email\</TableColumnHeader>
<TableColumnHeader px={4}>Project\</TableColumnHeader>
<TableColumnHeader px={4}>Status\</TableColumnHeader>
<TableColumnHeader px={4}>Created Date\</TableColumnHeader>
</TableRow>
</TableHeader>

    <TableBody>
      {data.map((row) => (
        <TableRow key={row.id}>
          <TableCell px={4} textWrap="nowrap">
            {row.name}
          </TableCell>

          <TableCell px={4} textWrap="nowrap">
            {row.phone}
          </TableCell>

          <TableCell px={4} textWrap="nowrap">
            {row.email || "-"}
          </TableCell>

          <TableCell px={4} textWrap="nowrap">
            {row.projectName || "-"}
          </TableCell>

          <TableCell px={4} textWrap="nowrap">
            <Badge
              colorPalette={
                row.status === "BOOKED"
                  ? "green"
                  : row.status === "IN_PROGRESS"
                    ? "blue"
                    : "orange"
              }
              variant="subtle"
            >
              {row.status.replace("_", " ")}
            </Badge>
          </TableCell>

          <TableCell px={4} textWrap="nowrap">
            {row.createdAt
              ? new Date(row.createdAt).toLocaleDateString()
              : "-"}
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </TableRoot>

  {!data.length && (
    <Text textAlign="center" fontSize="xs" pt={14}>
      No Data!
    </Text>
  )}
</Box>

);
};

export default ReferenceTable;
