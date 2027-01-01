import { serviceMetadata, servicePage } from "@/components/services/ServicePage";

// লেখা: src/lib/serviceConfig.ts ("medicine"); নকশা: ServicePage (নার্স পাতার মতো)
export const generateMetadata = serviceMetadata("medicine");
export default servicePage("medicine");
