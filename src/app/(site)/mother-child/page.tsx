import { serviceMetadata, servicePage } from "@/components/services/ServicePage";

// লেখা: src/lib/serviceConfig.ts ("mother_child"); নকশা: ServicePage (নার্স পাতার মতো)
export const generateMetadata = serviceMetadata("mother_child");
export default servicePage("mother_child");
