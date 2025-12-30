import { useQuery } from "@tanstack/react-query"
import apiInstance from "./github"


export const getRepos = () => {
    return useQuery({
        queryKey: ['repos'],
        queryFn: () => apiInstance.get('repos'),
        select: (response) => response.data
    })
}