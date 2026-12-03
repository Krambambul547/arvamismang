# Projekti arendusreeglid (AGENTS.md)

## 1. Issue'd ja töökorraldus
- Enne uue funktsiooni või paranduse tegemist kontrolli olemasolevaid issue'sid, et vältida duplikaate.
- Loo iga uue ülesande jaoks eraldi GitHub issue.
- Kasuta issue pealkirjades ja veateadetes **Connextra vormi** (*"Mina kui [roll] soovin [tegevus], et [eesmärk]"*).
- Lisa igale issue'le selged **vastuvõtukriteeriumid** (*Acceptance Criteria*), mille alusel saab valmimist kontrollida.

## 2. Tööharud (Branches) ja muudatuste ühendamine
- Ära tee muudatusi otse `main`-harusse. Loo iga issue lahendamiseks **eraldi tööharu** (nt `feature/max-number` või `fix/score-bug`).
- Kui töö on valmis ja vastuvõtukriteeriumid on täidetud, küsi enne ühendamist kasutajalt kinnitust.
- Pärast kinnituse saamist:
  1. Ühenda tööharu muudatused **ühe commit'ina** (`squash merge`) `main`-harusse.
  2. Laadi muudatused GitHubi (`git push`).
  3. Sulge vastav GitHub issue.
  4. Kustuta kasutatud tööharu nii lokaalselt kui ka GitHubist.
