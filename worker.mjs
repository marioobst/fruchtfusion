// Private game Worker. Only obst.party calls this through a service binding.
export default {fetch(request,env){return env.ASSETS.fetch(request);}};
