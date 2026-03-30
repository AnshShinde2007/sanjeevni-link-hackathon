import { ConnectOptions, useVoice } from "@humeai/voice-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./ui/button";
import { Phone, MessageSquare } from "lucide-react";

export default function StartCall({
  accessToken,
  onStartTextChat,
}: {
  accessToken: string;
  onStartTextChat?: () => void;
}) {
  const { status, connect } = useVoice();

  const EVI_CONNECT_OPTIONS: ConnectOptions = {
    auth: { type: "accessToken", value: accessToken },
    configId: process.env.NEXT_PUBLIC_HUME_CONFIG_ID || undefined,
  };

  return (
    <AnimatePresence>
      {status.value !== "connected" ? (
        <motion.div
          className={
            "absolute inset-0 p-4 flex items-center justify-center bg-background/95 backdrop-blur-sm z-50 rounded-2xl"
          }
          initial="initial"
          animate="enter"
          exit="exit"
          variants={{
            initial: { opacity: 0 },
            enter: { opacity: 1 },
            exit: { opacity: 0 },
          }}
        >
          <AnimatePresence>
            <motion.div
              className="flex flex-col items-center gap-3"
              variants={{
                initial: { scale: 0.5 },
                enter: { scale: 1 },
                exit: { scale: 0.5 },
              }}
            >
              <Button
                className={"z-50 flex items-center gap-1.5 w-full"}
                onClick={() => {
                  connect(EVI_CONNECT_OPTIONS)
                    .then(() => {})
                    .catch((e) => {
                      console.error("Connection error:", e);
                    })
                    .finally(() => {});
                }}
              >
                <span>
                  <Phone
                    className={"size-4 opacity-50"}
                    strokeWidth={2}
                    stroke={"currentColor"}
                  />
                </span>
                <span>Start Voice Chat</span>
              </Button>
              <span className="text-sm text-muted-foreground uppercase tracking-widest font-medium">or</span>
              <Button
                variant="outline"
                className={"z-50 flex items-center gap-2.5 w-full bg-background"}
                onClick={onStartTextChat}
              >
                <span>
                  <MessageSquare
                    className={"size-4 opacity-50"}
                    strokeWidth={2}
                    stroke={"currentColor"}
                  />
                </span>
                <span>Start Normal Chat</span>
              </Button>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
