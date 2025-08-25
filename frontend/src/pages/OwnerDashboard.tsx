import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const OwnerDashboard = () => {
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">Store Owner Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">Welcome, {user?.name}</span>
              <Button onClick={handleLogout} variant="outline" size="sm">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>My Store Performance</CardTitle>
                <CardDescription>Electronics Superstore</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-yellow-500 mb-2">4.25</div>
                  <div className="text-sm text-gray-500">Average Rating</div>
                  <div className="text-xs text-gray-400">Based on 4 customer reviews</div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>5 stars</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-gray-200 rounded">
                        <div className="w-3/4 h-2 bg-yellow-400 rounded"></div>
                      </div>
                      <span className="text-gray-500">3</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>4 stars</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-gray-200 rounded">
                        <div className="w-1/4 h-2 bg-yellow-400 rounded"></div>
                      </div>
                      <span className="text-gray-500">1</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>3 stars</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-gray-200 rounded"></div>
                      <span className="text-gray-500">0</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>2 stars</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-gray-200 rounded"></div>
                      <span className="text-gray-500">0</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>1 star</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-gray-200 rounded"></div>
                      <span className="text-gray-500">0</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Store Information</CardTitle>
                <CardDescription>Your store details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-medium text-gray-700">Store Name</div>
                    <div className="text-lg">Electronics Superstore</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700">Address</div>
                    <div className="text-sm text-gray-600">100 Tech Plaza, Silicon Valley</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700">Contact Email</div>
                    <div className="text-sm text-gray-600">contact@electronicsstore.com</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700">Member Since</div>
                    <div className="text-sm text-gray-600">January 2024</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Customer Reviews</CardTitle>
              <CardDescription>Recent feedback from your customers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium">J</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium">John Doe Regular User</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-yellow-400 text-sm">★</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Great selection of electronics and excellent customer service!</p>
                    <div className="text-xs text-gray-400 mt-1">2 days ago</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium">J</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium">Jane Smith Customer</span>
                      <div className="flex">
                        {[...Array(4)].map((_, i) => (
                          <span key={i} className="text-yellow-400 text-sm">★</span>
                        ))}
                        <span className="text-gray-300 text-sm">★</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Good prices, but delivery took longer than expected.</p>
                    <div className="text-xs text-gray-400 mt-1">5 days ago</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium">R</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium">Robert Johnson User</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-yellow-400 text-sm">★</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Amazing store with top-quality products. Highly recommended!</p>
                    <div className="text-xs text-gray-400 mt-1">1 week ago</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};
