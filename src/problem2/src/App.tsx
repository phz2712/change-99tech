import { SWRConfig } from "swr";
import ExchangeForm from "./container/ExchangeForm";

export default function App() {
  return (
    <SWRConfig
      value={{
        revalidateOnFocus: false,
      }}
    >
      <div className="min-h-screen bg-background flex items-center justify-center">
        <ExchangeForm />
      </div>
    </SWRConfig>
  );
}
