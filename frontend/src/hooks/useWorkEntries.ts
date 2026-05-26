import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { workEntryApi, workTypeApi } from '../lib/api';
import type { FilterOptions, UpdateWorkEntryDto } from '../types';

export const useWorkEntries = (filters: FilterOptions = {}) => {
  return useQuery({
    queryKey: ['workEntries', filters],
    queryFn: () => workEntryApi.getAll(filters),
  });
};

export const useWorkEntry = (id: string) => {
  return useQuery({
    queryKey: ['workEntry', id],
    queryFn: () => workEntryApi.getById(id),
    enabled: !!id,
  });
};

export const useCreateWorkEntry = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: workEntryApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workEntries'] });
    },
  });
};

export const useUpdateWorkEntry = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateWorkEntryDto }) =>
      workEntryApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['workEntries'] });
      queryClient.invalidateQueries({ queryKey: ['workEntry', variables.id] });
    },
  });
};

export const useDeleteWorkEntry = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: workEntryApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workEntries'] });
    },
  });
};

export const useWorkTypes = () => {
  return useQuery({
    queryKey: ['workTypes'],
    queryFn: workTypeApi.getAll,
    staleTime: 1000 * 60 * 60, // 1 hour - work types don't change often
  });
};