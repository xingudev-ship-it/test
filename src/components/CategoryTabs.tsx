import { CategoryTab, CATEGORY_TABS } from '../types'

type CategoryTabsProps = {
  activeTab: CategoryTab
  onTabChange: (tab: CategoryTab) => void
  counts: Record<CategoryTab, number>
}

export const CategoryTabs = ({ activeTab, onTabChange, counts }: CategoryTabsProps) => {
  return (
    <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
      {CATEGORY_TABS.map(tab => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`
            px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
            transition-all duration-200 ease-out
            ${activeTab === tab.id
              ? 'bg-slate-800 text-white shadow-lg scale-105'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:scale-102'
            }
          `}
        >
          {tab.label}
          <span className={`
            ml-2 px-1.5 py-0.5 rounded-full text-xs
            ${activeTab === tab.id ? 'bg-white/20' : 'bg-slate-200'}
          `}>
            {counts[tab.id]}
          </span>
        </button>
      ))}
    </div>
  )
}
