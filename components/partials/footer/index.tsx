import React from "react";
import FooterContent from "./footer-content";

const DashBoardFooter = () => {
  return (
    <FooterContent>
      <div className="flex justify-between items-center text-default-600">
        <div className="text-center md:ltr:text-start md:rtl:text-right text-sm">
          COPYRIGHT &copy; {new Date().getFullYear()}, All rights Reserved
        </div>
        <div className="md:ltr:text-right md:rtl:text-end text-center text-sm">
          Powered by{" "}
          <a
            href="#"
            target="_blank"
            className="text-primary font-semibold"
            rel="noopener noreferrer"
          >
            MACROTECH BUSINESS SOLUTIONS
          </a>
        </div>
      </div>
    </FooterContent>
  );
};

export default DashBoardFooter;

