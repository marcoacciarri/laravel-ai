import UserProfileController from './UserProfileController'
import TeamController from './TeamController'

const Livewire = {
    UserProfileController: Object.assign(UserProfileController, UserProfileController),
    TeamController: Object.assign(TeamController, TeamController),
}

export default Livewire