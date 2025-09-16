import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";

const UserProfile = () => {
  return (
    <div className="bg-cinema-medium border-b border-cinema-light">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src="/api/placeholder/48/48" />
              <AvatarFallback className="bg-cinema-light text-cinema-text">
                LU
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-xl font-semibold text-cinema-text">
                luzkinha292
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
