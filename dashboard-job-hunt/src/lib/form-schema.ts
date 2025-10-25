import z from "zod";
import { JOBTYPES } from "@/constants";

export const jobFormSchema = z.object({
  roles: z
    .string({ message: "Job Title is required" })
    .min(3, { message: "Job Title must be at least 3 characters" }),
  jobType: z.enum(JOBTYPES, {
    message: "You need to select a job type",
  }),
  salaryFrom: z.string({ message: "Salary From is required" }),
  salaryTo: z.string({ message: "Salary To is required" }),
  categoryId: z.string({ message: "Category is required" }),
  requiredSkills: z.array(z.string()).nonempty({
    message: "Required skills must be at least 1",
  }),
  jobDescription: z
    .string({ message: "Description is required" })
    .min(10, { message: "Description must be at least 10 characters" }),
  responsibility: z
    .string({ message: "Responsibility is required" })
    .min(10, { message: "Responsibility must be at least 10 characters" }),
  whoYouAre: z
    .string({ message: "Who You Are is required" })
    .min(10, { message: "Who You Are must be at least 10 characters" }),
  niceToHaves: z
    .string({ message: "Nice To Haves is required" })
    .min(10, { message: "Nice To Haves must be at least 10 characters" }),
  benefits: z.array(z.string()).nonempty({
    message: "Benefits must be at least 1",
  }),
});
