import { DataGrid } from '@/components/common/DataGrid';
import { useWebsiteSessionsQuery } from '@/components/hooks';
import { SessionsTable } from './sessions/SessionsTable';

// Custom to this fork: the visitors of the selected period with their IP hash
// (never the IP itself), location, browser, OS and device, shown on the website overview.
export function WebsiteIpPanel({ websiteId }: { websiteId: string }) {
  const queryResult = useWebsiteSessionsQuery(websiteId);

  return (
    <DataGrid query={queryResult} allowPaging allowSearch>
      {({ data }) => <SessionsTable data={data} websiteId={websiteId} />}
    </DataGrid>
  );
}
