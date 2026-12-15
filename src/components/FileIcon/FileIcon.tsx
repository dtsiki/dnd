import { colors } from "../../styles/colors";
import { IFileIconProps } from "./FileIcon.types";

const FOLDER_COLOR = colors.yellow.light;
const FILE_COLOR = colors.violet.lighter;

export const GridFileIcon = ({ item, size = 64 }: IFileIconProps) => {
  if (item.getType() === "folder") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clip-path="url(#clip0_1138_2455)">
          <path
            d="M30.472 3.045H28.952V1.525H27.432V-0.00500488H6.092V12.195H1.522V13.715H9.142V12.195H7.622V1.525H24.382V7.615H30.472V22.855H28.952V25.905H30.472V30.475H32.002V4.575H30.472V3.045Z"
            fill={FOLDER_COLOR}
          />
          <path
            d="M30.472 30.475H7.62199V31.995H30.472V30.475Z"
            fill={FOLDER_COLOR}
          />
          <path
            d="M28.952 19.8051H27.432V22.8551H28.952V19.8051Z"
            fill={FOLDER_COLOR}
          />
          <path
            d="M27.432 16.765H25.902V19.805H27.432V16.765Z"
            fill={FOLDER_COLOR}
          />
          <path
            d="M25.902 15.235H10.672V16.765H25.902V15.235Z"
            fill={FOLDER_COLOR}
          />
          <path
            d="M10.672 13.715H9.142V15.235H10.672V13.715Z"
            fill={FOLDER_COLOR}
          />
          <path
            d="M7.622 27.425H6.092V30.475H7.622V27.425Z"
            fill={FOLDER_COLOR}
          />
          <path
            d="M6.09201 24.385H4.57201V27.425H6.09201V24.385Z"
            fill={FOLDER_COLOR}
          />
          <path
            d="M4.572 21.335H3.052V24.385H4.572V21.335Z"
            fill={FOLDER_COLOR}
          />
          <path
            d="M3.052 18.285H1.522V21.335H3.052V18.285Z"
            fill={FOLDER_COLOR}
          />
          <path
            d="M1.522 13.715H0.0019989V18.285H1.522V13.715Z"
            fill={FOLDER_COLOR}
          />
        </g>
        <defs>
          <clipPath id="clip0_1138_2455">
            <rect width={size} height={size} fill="white" />
          </clipPath>
        </defs>
      </svg>
    );
  }

  switch (item.getExtension()) {
    case "gif":
    case "png":
    case "jpg":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M27.425 6.09H25.905V4.57H24.385V3.04H22.855V1.52H21.335V0H3.04501V32H28.955V7.62H27.425V6.09ZM27.425 30.47H4.57501V1.52H19.805V9.14H27.425V30.47Z"
            fill={FILE_COLOR}
          />
          <path
            d="M19.805 19.81V18.28H18.285V19.81H9.145V18.28H7.615V7.62H6.095V24.38H7.615V21.33H24.385V24.38H25.905V10.66H24.385V18.28H22.855V19.81H19.805Z"
            fill={FILE_COLOR}
          />
          <path
            d="M24.385 24.38H7.61502V25.9H24.385V24.38Z"
            fill={FILE_COLOR}
          />
          <path
            d="M22.855 16.76H21.335V18.28H22.855V16.76Z"
            fill={FILE_COLOR}
          />
          <path
            d="M21.335 15.24H18.285V16.76H21.335V15.24Z"
            fill={FILE_COLOR}
          />
          <path
            d="M18.285 16.76H16.765V18.28H18.285V16.76Z"
            fill={FILE_COLOR}
          />
          <path
            d="M16.765 15.24H15.235V16.76H16.765V15.24Z"
            fill={FILE_COLOR}
          />
          <path
            d="M15.235 13.71H12.195V15.24H15.235V13.71Z"
            fill={FILE_COLOR}
          />
          <path
            d="M12.195 15.24H10.665V16.76H12.195V15.24Z"
            fill={FILE_COLOR}
          />
          <path
            d="M10.665 16.76H9.14502V18.28H10.665V16.76Z"
            fill={FILE_COLOR}
          />
          <path
            d="M12.195 9.14001H9.14502V12.19H12.195V9.14001Z"
            fill={FILE_COLOR}
          />
          <path d="M16.765 6.09H7.61502V7.62H16.765V6.09Z" fill={FILE_COLOR} />
        </svg>
      );
    case "pdf":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clip-path="url(#clip0_1138_2337)">
            <path
              d="M30.472 6.1H25.9V1.525H27.43V0H6.092V12.2H4.572V13.72H6.092V16.77H4.572V13.72H3.052V25.91H4.572V27.43H6.092V32H32V4.575H30.47L30.472 6.1ZM7.622 18.285H12.192V22.855H9.142V25.905H7.622V18.285ZM30.472 30.475H7.622V27.425H25.9V25.905H27.43V18.285H25.9V16.765H7.622V1.525H24.382V7.615H30.472V30.475ZM18.282 19.805V24.385H16.762V25.905H13.712V18.285H16.762V19.805H18.282ZM24.382 21.335V22.855H21.332V25.905H19.812V18.285H24.382V19.805H21.332V21.335H24.382Z"
              fill={FILE_COLOR}
            />
            <path
              d="M30.472 3.04504H28.952V4.57504H30.472V3.04504Z"
              fill={FILE_COLOR}
            />
            <path
              d="M28.952 1.52502H27.432V3.04502H28.952V1.52502Z"
              fill={FILE_COLOR}
            />
            <path
              d="M16.762 19.8051H15.242V24.3851H16.762V19.8051Z"
              fill={FILE_COLOR}
            />
            <path
              d="M10.672 19.8051H9.142V21.3351H10.672V19.8051Z"
              fill={FILE_COLOR}
            />
          </g>
          <defs>
            <clipPath id="clip0_1138_2337">
              <rect width={size} height={size} fill="white" />
            </clipPath>
          </defs>
        </svg>
      );
    case "txt":
    case "docx":
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clip-path="url(#clip0_1138_2425)">
            <path
              d="M28.952 4.57495H27.432V30.475H28.952V4.57495Z"
              fill={FILE_COLOR}
            />
            <path
              d="M27.432 3.04504H25.902V4.57504H27.432V3.04504Z"
              fill={FILE_COLOR}
            />
            <path
              d="M25.902 1.52502H24.382V3.04502H25.902V1.52502Z"
              fill={FILE_COLOR}
            />
            <path
              d="M25.9 7.61504H24.38V6.10004H22.86V4.57504H21.33V3.04504H3.052V32H25.9V7.61504ZM24.38 30.475H4.572V4.57504H18.282V10.665H24.382L24.38 30.475Z"
              fill={FILE_COLOR}
            />
            <path
              d="M24.382 -0.00500488H4.572V1.525H24.382V-0.00500488Z"
              fill={FILE_COLOR}
            />
            <path
              d="M21.332 25.905H7.622V27.425H21.332V25.905Z"
              fill={FILE_COLOR}
            />
            <path
              d="M21.332 19.8051H7.622V21.3351H21.332V19.8051Z"
              fill={FILE_COLOR}
            />
            <path
              d="M21.332 13.715H7.622V15.235H21.332V13.715Z"
              fill={FILE_COLOR}
            />
            <path
              d="M13.712 7.61499H7.622V9.14499H13.712V7.61499Z"
              fill={FILE_COLOR}
            />
          </g>
          <defs>
            <clipPath id="clip0_1138_2425">
              <rect width={size} height={size} fill="white" />
            </clipPath>
          </defs>
        </svg>
      );
  }
};

export const SidebarFileIcon = ({ item, size = 24 }: IFileIconProps) => {
  if (item.getType() === "folder") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="4" y="4" width="6" height="2" fill={FOLDER_COLOR} />
        <rect x="4" y="18" width="16" height="2" fill={FOLDER_COLOR} />
        <rect x="20" y="8" width="2" height="10" fill={FOLDER_COLOR} />
        <rect x="2" y="6" width="2" height="12" fill={FOLDER_COLOR} />
        <rect x="10" y="6" width="10" height="2" fill={FOLDER_COLOR} />
      </svg>
    );
  }

  const ext = item.getExtension();

  switch (ext) {
    case "gif":
    case "png":
    case "jpg":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="4" y="2" width="16" height="2" fill={FILE_COLOR} />
          <rect x="4" y="20" width="16" height="2" fill={FILE_COLOR} />
          <rect x="2" y="4" width="2" height="16" fill={FILE_COLOR} />
          <rect x="20" y="4" width="2" height="16" fill={FILE_COLOR} />
          <rect x="16" y="12" width="2" height="2" fill={FILE_COLOR} />
          <rect x="14" y="14" width="2" height="2" fill={FILE_COLOR} />
          <rect x="18" y="14" width="2" height="2" fill={FILE_COLOR} />
          <rect x="10" y="14" width="2" height="2" fill={FILE_COLOR} />
          <rect x="12" y="16" width="2" height="2" fill={FILE_COLOR} />
          <rect x="14" y="18" width="2" height="2" fill={FILE_COLOR} />
          <rect x="20" y="16" width="2" height="2" fill={FILE_COLOR} />
          <rect x="8" y="16" width="2" height="2" fill={FILE_COLOR} />
          <rect x="6" y="18" width="2" height="2" fill={FILE_COLOR} />
          <rect x="8" y="6" width="2" height="2" fill={FILE_COLOR} />
          <rect x="6" y="8" width="2" height="2" fill={FILE_COLOR} />
          <rect x="8" y="10" width="2" height="2" fill={FILE_COLOR} />
          <rect x="10" y="8" width="2" height="2" fill={FILE_COLOR} />
        </svg>
      );
    case "pdf":
    case "txt":
    case "docx":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="4" width="2" height="16" fill={FILE_COLOR} />
          <rect x="4" y="2" width="12" height="2" fill={FILE_COLOR} />
          <rect x="20" y="8" width="2" height="12" fill={FILE_COLOR} />
          <rect x="4" y="20" width="16" height="2" fill={FILE_COLOR} />
          <rect x="18" y="6" width="2" height="2" fill={FILE_COLOR} />
          <rect x="16" y="4" width="2" height="2" fill={FILE_COLOR} />
          <rect x="12" y="4" width="2" height="6" fill={FILE_COLOR} />
          <rect x="12" y="10" width="8" height="2" fill={FILE_COLOR} />
          <rect x="6" y="12" width="4" height="2" fill={FILE_COLOR} />
          <rect x="6" y="16" width="6" height="2" fill={FILE_COLOR} />
        </svg>
      );
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="4" width="2" height="16" fill={FILE_COLOR} />
          <rect x="4" y="2" width="12" height="2" fill={FILE_COLOR} />
          <rect x="20" y="8" width="2" height="12" fill={FILE_COLOR} />
          <rect x="4" y="20" width="16" height="2" fill={FILE_COLOR} />
          <rect x="18" y="6" width="2" height="2" fill={FILE_COLOR} />
          <rect x="16" y="4" width="2" height="2" fill={FILE_COLOR} />
          <rect x="12" y="4" width="2" height="6" fill={FILE_COLOR} />
          <rect x="12" y="10" width="8" height="2" fill={FILE_COLOR} />
        </svg>
      );
  }
};
