import { ImageResponse } from "next/og";

export const alt =
  "Smile Architect Orthodontic Center & Dental Clinic, Nashik — Dr. Digvijay Patil (MDS, Manipal) & Dr. Shweta Patil";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F5F0",
          padding: 40,
        }}
      >
        {/* Inner architectural double-hairline frame */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "2px solid #102828",
            backgroundColor: "#F7F5F0",
            padding: "50px 60px",
          }}
        >
          {/* Top Brand Bar */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              borderBottom: "1px solid #E2DDD2",
              paddingBottom: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 18,
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#102828",
                  border: "1px solid #A68049",
                }}
              >
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 23C5 13 9.8 7 16 7C22.2 7 27 13 27 23"
                    stroke="#F4F1EA"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8.5 23.5C10.8 25.6 13.3 26.5 16 26.5C18.7 26.5 21.2 25.6 23.5 23.5"
                    stroke="#A68049"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1="16"
                    y1="3.5"
                    x2="16"
                    y2="10.5"
                    stroke="#A68049"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    color: "#8F6A34",
                    textTransform: "uppercase",
                  }}
                >
                  Orthodontics &amp; Family Dentistry
                </span>
                <span
                  style={{
                    fontSize: 14,
                    letterSpacing: "0.1em",
                    color: "#5C6664",
                    marginTop: 4,
                    textTransform: "uppercase",
                  }}
                >
                  Patil Colony · Near Vidya Vikas Circle · Nashik
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #A68049",
                backgroundColor: "#EFEAE0",
                padding: "10px 18px",
                fontSize: 16,
                fontWeight: 600,
                color: "#102828",
                letterSpacing: "0.06em",
              }}
            >
              EST. 2011
            </div>
          </div>

          {/* Center Hero Title */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 24,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 64,
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                color: "#102828",
              }}
            >
              Smile Architect
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 32,
                fontWeight: 500,
                lineHeight: 1.25,
                color: "#A68049",
                marginTop: 10,
              }}
            >
              Orthodontic Center &amp; Dental Clinic, Nashik
            </div>
            <div
              style={{
                display: "flex",
                width: 84,
                height: 3,
                backgroundColor: "#A68049",
                marginTop: 24,
                marginBottom: 22,
              }}
            />
            <div
              style={{
                display: "flex",
                fontSize: 25,
                fontWeight: 500,
                color: "#132322",
              }}
            >
              Dr. Digvijay Patil (MDS, Manipal) &amp; Dr. Shweta Patil
            </div>
          </div>

          {/* Bottom Proof Bar */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              backgroundColor: "#102828",
              color: "#F4F1EA",
              padding: "20px 28px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 16,
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              <span style={{ color: "#D4BC91" }}>
                4.9★ (474+ Google Reviews)
              </span>
              <span style={{ color: "#A68049" }}>·</span>
              <span>Est. 2011</span>
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 18,
                color: "#F4F1EA",
                letterSpacing: "0.02em",
              }}
            >
              +91 95454 55007 · Mon–Sat, 10 AM – 9 PM
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
