import { Metadata } from "next";
import { BhumiCareDocument } from "@/src/components/bhumi-care/BhumiCareDocument";

export const metadata: Metadata = {
  title: "Bhumi Care — Ethics & Child Protection Committee",
  description:
    "Bhumi Care provides a safe and confidential platform for Bhumi volunteers and employees to report ethical concerns, harassment, or workplace issues through the Ethics and POSH Committee. Includes the Child Protection Policy and reporting mechanisms.",
};

export default function BhumiCarePage() {
  return <BhumiCareDocument />;
}
