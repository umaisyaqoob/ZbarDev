"use client";

import ZBarChatBar from "@/components/ZBarChatBar";
import ZBarDisclaimer from "@/components/ZBarDisclaimer";

export default function Home() {
  return (
   <>
     <ZBarChatBar
      onSend={(text: string) => console.log("send", text)}
      onAttach={(file: File) => console.log("attached", file)}
      onOpenSidebar={() => console.log("sidebar opened")}
    />

    <ZBarDisclaimer />
   </>
  );
}
