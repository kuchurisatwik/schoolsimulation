import { Breadcrumb } from '../components/Breadcrumb'
import { ClassCard } from '../components/ClassCard'
import { classes, getPlatformCounts } from '../data'

export function ClassSelection() {
  const counts = getPlatformCounts()

  return (
    <div className="page">
      <div className="page-head">
        <div className="page-head__bar">
          <Breadcrumb items={[{ label: 'Classes' }]} />
        </div>
        <p className="eyebrow">Step 1 of 3</p>
        <h1 className="page-head__title">Which class are you in?</h1>
        <p className="page-head__lede">
          Pick your class and every explanation, example and simulation adapts to it. {counts.topics} topics and{' '}
          {counts.simulations} labs are ready across classes 6 to 12.
        </p>
      </div>

      <div className="grid grid--classes">
        {classes.map((level, index) => (
          <ClassCard key={level.id} level={level} index={index} />
        ))}
      </div>
    </div>
  )
}
