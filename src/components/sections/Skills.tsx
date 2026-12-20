import { Section } from '@/components/Section'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { skillGroups } from '@/data/portfolio'

export function Skills() {
  return (
    <Section id="skills" title="Skills" lead="Grouped by architectural layer, from the code up to production.">
      <Tabs defaultValue={skillGroups[0].id}>
        <TabsList aria-label="Skill categories">
          {skillGroups.map((group) => (
            <TabsTrigger key={group.id} value={group.id}>
              {group.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {skillGroups.map((group) => (
          <TabsContent key={group.id} value={group.id}>
            <p className="text-muted-foreground">{group.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill}>
                  <Badge variant="default" className="px-3 py-1.5 text-sm">
                    {skill}
                  </Badge>
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </Section>
  )
}
