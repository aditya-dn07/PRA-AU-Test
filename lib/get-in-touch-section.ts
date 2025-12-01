import { client } from "@/sanity/lib/client";

export interface GetInTouchSectionData {
  smallTitle?: string;
  heading?: string;
  description?: string;
  formTitle?: string;
  formFields?: {
    showResidenceType?: boolean;
    showBuyerType?: boolean;
    residenceTypes?: string[];
    buyerTypes?: string[];
  };
}

const GET_IN_TOUCH_QUERY = `*[_type == "homeGetInTouchSection" && _id == "homeGetInTouchSection"][0] {
  smallTitle,
  heading,
  description,
  formTitle,
  formFields {
    showResidenceType,
    showBuyerType,
    residenceTypes,
    buyerTypes
  }
}`;

export async function getGetInTouchSection(): Promise<
  GetInTouchSectionData | null
> {
  try {
    const data = await client.fetch<GetInTouchSectionData>(
      GET_IN_TOUCH_QUERY
    );
    return data;
  } catch (error) {
    console.error("Error fetching Get In Touch section:", error);
    return null;
  }
}
