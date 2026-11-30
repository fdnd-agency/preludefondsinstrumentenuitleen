## Teamafspraken 

- Elke dag houden we om `13:45` een korte standup (online `voor 10 uur`)
- Elke dag houden we voor `17:00` een korte sitdown (Wat heb je die dag af kunnen krijgen)
- De scrum leader geeft elke week aan wat aan het eind van de week af moet
- De wekelijkse planning wordt op teams gedeeld.
- Taken en voortgang houden we bij in het projectboard
- Iedere taak heeft een duidelijke hoofdverantwoordelijke
- We starten taken aan de hand van issues
- Blockers communiceren we op tijd
- We verdelen het werk zo dat iedereen bijdraagt aan alle fases van de dlc
- We vragen en geven actief feedback
- We volgen de FDND code conventies
- We reviewen elkaars werk voordat het wordt gemerged
- We ondersteunen elkaar bij onze persoonlijke leerdoelen.
- We spreken elkaar aan als het nodig 
- Elke vrijdag reflecteren we kort op onze samenwerking en maken we een nieuwe planning voor de volgende week

## Workflow
We werken vanuit kleine en duidelijke issues (proces en doel moet navolgbaar zijn)

```bash
issue
-> branch
-> commits
-> pull request
-> review
-> feedback verwerken
-> mergen
-> done
```

### `Branches`
Vanuit de main maken wij branches aan voor een korte taak.
- De naam beschrijft waar je aan werkt, bijvoorbeeld:
```
feature-overview-table
fix-instrument-image
docs-contributing
```
Een branch hoort bij een duidelijk issue en blijft gericht op 1 taak of feature

### Atomic design 
We werken met een atomic design we hebben 3 mappen waar we de componenten in op delen. Atoms, molecules & organisme.

### `Commits`
We volgen de FDND workflowconventies en gebruiken conventional commits.

Structuur:
```
type: korte beschrijving #issuenummer
```
- `Feat:` nieuwe functionaliteit
- `Fix:` probleem oplossen
- `docs:` documentatie
- `Refactor:` code verbeteren zonder de functionaliteit te veranderen
- `test:` tests toevoegen of aanpassen
- `style:` wat toegevoegd of veranderd aan de styling
  
> Iedere relevante commit verwijst naar het bijbehorende issue

## Code conventies
We volgen de [FDND code conventies](https://docs.fdnd.nl/conventies.html#pull-request)

***


### Reflecteren op de samenwerking
Aan het einde van iedere week bespreken we kort:
- Wat ging goed?
- Wat liep minder goed?
- Waren verantwoordelijkheden duidelijk?
- Hebben we knelpunten op tijd besproken?
- Hoe verliep feedback geven en ontvangen?
- Wat willen we volgende week verbeteren?

### Stand ups & communicatie
Op iedere lesdag houden we een korte stand up

iedereen benoemt:
- Waar ben ik mee bezig?
- Wat is mijn volgende stap?
- Loop ik ergens op vast?

### Definition of Ready
Een issue kan opgepakt worden als dit alles erin staat:
- User story
- Scope
- Designs
- acceptance criteria
- Features
- Poker planning
- MosCow labels

### Definition of Done 
Een issue kan opgepakt worden als dit alles erin staat:
- acceptance criteria
- Test (RAPPE)
- Review (project board)
- Pull Request
