export function LoadingSkeleton({ count = 5 }: { count?: number }) {
  return (
    <tbody aria-live="polite" aria-busy="true">
      {Array.from({ length: count }).map((_, i) => (
        <tr key={i} className="animate-pulse-slow border-b border-divider">
          <td className="px-4 py-3">
            <div className="h-4 w-20 bg-divider rounded" />
          </td>
          <td className="px-4 py-3">
            <div className="h-4 w-32 bg-divider rounded" />
          </td>
          <td className="px-4 py-3">
            <div className="h-4 w-24 bg-divider rounded" />
          </td>
          <td className="px-4 py-3">
            <div className="h-4 w-20 bg-divider rounded" />
          </td>
          <td className="px-4 py-3">
            <div className="h-4 w-24 bg-divider rounded" />
          </td>
          <td className="px-4 py-3">
            <div className="h-4 w-16 bg-divider rounded" />
          </td>
          <td className="px-4 py-3">
            <div className="h-4 w-16 bg-divider rounded" />
          </td>
          <td className="px-4 py-3">
            <div className="h-4 w-20 bg-divider rounded" />
          </td>
          <td className="px-4 py-3">
            <div className="h-4 w-16 bg-divider rounded" />
          </td>
        </tr>
      ))}
    </tbody>
  );
}