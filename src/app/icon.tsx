import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 6,
          border: "1px solid #A68049",
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 23C5 13 9.8 7 16 7C22.2 7 27 13 27 23"
            stroke="#F4F1EA"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M8.5 23.5C10.8 25.6 13.3 26.5 16 26.5C18.7 26.5 21.2 25.6 23.5 23.5"
            stroke="#A68049"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="16"
            y1="3.5"
            x2="16"
            y2="10.5"
            stroke="#A68049"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
