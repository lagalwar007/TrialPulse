import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSites, getIssues, getActivities, acknowledgeIssue } from '../../../mocks/mockApi';

export function useSites() {
  return useQuery({
    queryKey: ['sites'],
    queryFn: getSites,
  });
}

export function useSiteIssues(siteId: string | undefined) {
  return useQuery({
    queryKey: ['issues', siteId],
    queryFn: () => getIssues(siteId!),
    enabled: !!siteId,
  });
}

export function useSiteActivities(siteId: string | undefined) {
  return useQuery({
    queryKey: ['activities', siteId],
    queryFn: () => getActivities(siteId!),
    enabled: !!siteId,
  });
}

export function useAcknowledgeIssue(siteId: string | undefined) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: acknowledgeIssue,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['issues', siteId] });
      queryClient.invalidateQueries({ queryKey: ['activities', siteId] });
      queryClient.invalidateQueries({ queryKey: ['sites'] });
    },
  });
}
