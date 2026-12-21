import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#102828",
          border: "4px solid #A68049",
        }}
      >
        <svg
          width="116"
          height="116"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 23C5 13 9.8 7 16 7C22.2 7 27 13 27 23"
            stroke="#F4F1EA"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M8.5 23.5C10.8 25.6 13.3 26.5 16 26.5C18.7 26.5 21.2 25.6 23.5 23.5"
            stroke="#A68049"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line
            x1="16"
            y1="3.5"
            x2="16"
            y2="10.5"
            stroke="#A68049"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
