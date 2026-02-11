import AdForm from "../components/AdForm";
import { createAd } from "../api/ads";

export default function CreateAdPage() {
  return (
    <div className="p-4 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-4">Create a New Ad</h1>
      
      <AdForm onSubmit={createAd} />
    </div>
  );
}
