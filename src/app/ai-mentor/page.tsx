import { PageWrapper } from "@/components/layout/page-wrapper";
import ChatInterface from "@/components/ai-mentor/chat-interface";
import { BrainCircuit } from "lucide-react";

export default function AiMentor() {
  return (
    <PageWrapper>
      <div className="flex flex-col h-full gap-2">
        <div className="flex items-center gap-2 max-w-4xl mx-auto w-full mb-4 px-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
            <BrainCircuit className="w-5 h-5 text-primary emerald-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-heading tracking-tight">Aura Mentor</h1>
            <p className="text-xs text-muted-foreground">
              Contextual intelligence tailored to your portfolio
            </p>
          </div>
        </div>

        <ChatInterface />
      </div>
    </PageWrapper>
  );
}
