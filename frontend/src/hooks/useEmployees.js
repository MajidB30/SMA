import { useMutation, useQuery } from "@tanstack/react-query";
import { createEmployee, getEmployees , deleteEmployee } from "../services/employeeService";

export const useCreateEmployee = () => {
  return useMutation({
    mutationFn: (data) => createEmployee(data),
  });
};

export const useEmployees = () => {
  return useQuery({
    queryKey: ["employees"],
    queryFn: getEmployees,
  });
};

export const useDeleteEmployee = () => {
  return useMutation({
    mutationFn: (id) => deleteEmployee(id),
  });
}