import React, {useEffect, useState, useMemo} from 'react'
import EventRow from './EventRow'
import EmptyState from '../../components/EmptyState'
import { TableSkeleton } from '../../components/Skeleton'

const SEARCH_DELAY_MS = 250

export default function ActivityFeed({ events, compact, type, loading, filters }) {
  const [query, setQuery] = useState('')
  const [appliedQuery, setAppliedQuery] = useState('')

  // Apply the search a beat after the last keystroke rather than on every one.
  useEffect(() => {
    const timer = setTimeout(() => setAppliedQuery(query), SEARCH_DELAY_MS)
    return () => clearTimeout(timer)
  }, [query])

  const needle = appliedQuery.trim().toLowerCase()

  const filtered = useMemo(
    () => 
  events.filter((event) => {
    if (type !== 'all' && event.type !== type) return false
    if (!needle) return true
    return (
      event.message.toLowerCase().includes(needle) ||
      event.actor.toLowerCase().includes(needle) ||
      event.target.toLowerCase().includes(needle)
    )
  }),
    [events, type, needle]
  )

  return (
    <>
      <div className="filters">
        <input
          type="search"
          className="input input--search"
          placeholder="Search by person, customer or message"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search activity"
        />
        {filters}
      </div>

      <div className="card">
        {loading ? (
          <TableSkeleton rows={12} columns={3} />
        ) : filtered.length === 0 ? (
          <EmptyState title="No matching events" body={`Nothing in the last ${events.length} events matches your filters.`} />
        ) : (
          <div className={`feed ${compact ? 'feed--compact' : ''}`}>
            <div className="feed__summary">
              Showing {filtered.length} of {events.length}
            </div>
            <ul className="feed__list">
              {filtered.map((event) => (
                <EventRow key={event.id} event={event} compact={compact} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  )
}
