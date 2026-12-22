import React from "react";
import { BreadcrumbCurrentLink, BreadcrumbEllipsis, BreadcrumbLink, BreadcrumbRoot, } from "@/components/ui/breadcrumb";
import { IoIosArrowForward } from "react-icons/io";
import { nanoid } from "@reduxjs/toolkit";

const PathBread = (props: any) => {
  const { filePath, pathChangeHandler } = props;
  const pathArray = filePath.split("/");

  const goBack = () => {
    const updatePath = pathArray.slice(0, -1);
    pathChangeHandler(updatePath.join("/"));
  };
  const goPath = (index: number) => {
    const updatePath = pathArray.slice(0, index + 1);
    pathChangeHandler(updatePath.join("/"));
  };

  return (
    <div className="pathContainer">
      <BreadcrumbRoot separator separatorGap={0}>
        {pathArray.map((item: string, index: number) => {
          const isStart = index < 2;
          const isEnd = index >= pathArray.length - 2;
          const isCurrentPath = index === pathArray.length - 1;
          const shouldEllipsis = index === 2 && pathArray.length > 4;
          return (
            <React.Fragment key={nanoid()}>
              {isCurrentPath ? (
                <BreadcrumbCurrentLink
                  outline={"none"}
                  color={"black"}
                  textWrap={"nowrap"}
                  fontSize={{ base: "xs", sm: "sm" }}
                  fontWeight={"400"}
                >
                  {item}
                </BreadcrumbCurrentLink>
              ) : isStart || isEnd ? (
                <BreadcrumbLink
                  href="#"
                  className="pathLink"
                  _hover={{ color: "black" }}
                  outline={"none"}
                  onClick={() => goPath(index)}
                  textWrap={"nowrap"}
                  _dark={{ color: "gray.300", _hover: { color: "gray.500" } }}
                  fontSize={{ base: "xs", sm: "sm" }}
                  fontWeight={"400"}
                >
                  {item}
                </BreadcrumbLink>
              ) : shouldEllipsis ? (
                <div className="ellipsis" onClick={goBack}>
                  <BreadcrumbEllipsis />
                </div>
              ) : null}
              {(isStart || shouldEllipsis || isEnd) &&
                index < pathArray.length - 1 && (
                  <div className="separator">
                    <IoIosArrowForward size={15} />
                  </div>
                )}
            </React.Fragment>
          );
        })}
      </BreadcrumbRoot>
    </div>
  );
};

export default PathBread;
