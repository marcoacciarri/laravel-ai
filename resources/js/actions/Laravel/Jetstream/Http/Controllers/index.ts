import Livewire from './Livewire'
import CurrentTeamController from './CurrentTeamController'
import TeamInvitationController from './TeamInvitationController'

const Controllers = {
    Livewire: Object.assign(Livewire, Livewire),
    CurrentTeamController: Object.assign(CurrentTeamController, CurrentTeamController),
    TeamInvitationController: Object.assign(TeamInvitationController, TeamInvitationController),
}

export default Controllers