"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

export const Header = () => {

const router = useRouter();
const navCreateJobPage = () => router.push("/post-a-job");

  return (
    <div className="pb-3 border-b border-border flex items-center justify-between">
      <div>
        <div>Company</div>
        <div className="font-semibold">Twitter</div>
      </div>

      <div>
        <Button className="rounded-none py-3 px-6 cursor-pointer"
        onClick={navCreateJobPage}
        >
          <Plus />
          Post a Job
        </Button>
      </div>
    </div>
  );
};
