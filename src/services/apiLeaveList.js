import { useQuery } from "@tanstack/react-query";
import { getModelData } from "../../src/services/ApiGets";

export const useMissionAssignments = () =>
  useQuery({
    queryKey: ["missionAssignments"],
    queryFn: () =>
      getModelData({
        model: "project.task",
        filter: "[('request_type','=','mission_assignment')]",
      }),
  });
