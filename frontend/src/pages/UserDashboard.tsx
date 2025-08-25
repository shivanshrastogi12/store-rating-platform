import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RatingComponent } from '@/components/shared/RatingComponent';
import { storeService } from '@/services/storeService';
import { Store } from '@/types';

export const UserDashboard = () => {
  const { user, logout } = useAuthStore();
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const handleLogout = () => {
    logout();
  };

  const fetchStores = async (searchTerm = '') => {
    try {
      setLoading(true);
      setError('');
      const response = await storeService.getStores({
        search: searchTerm,
        limit: 20
      });
      
      if (response.success) {
        setStores(response.data.stores);
      } else {
        setError('Failed to load stores');
      }
    } catch (err: any) {
      console.error('Error fetching stores:', err);
      setError(err.response?.data?.message || 'Failed to load stores');
    } finally {
      setLoading(false);
    }
  };

  const handleRateStore = async (storeId: number, rating: number) => {
    try {
      const response = await storeService.rateStore(storeId, rating);
      
      if (response.success) {
        // Update the store in the local state
        setStores(prevStores => 
          prevStores.map(store => 
            store.id === storeId 
              ? { 
                  ...store, 
                  user_rating: rating,
                  average_rating: response.data.store.average_rating,
                  total_ratings: response.data.store.total_ratings
                }
              : store
          )
        );
      }
    } catch (error: any) {
      console.error('Rating failed:', error);
      alert('Failed to submit rating: ' + (error.response?.data?.message || 'Unknown error'));
      throw error;
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchStores(search);
  };

  useEffect(() => {
    fetchStores();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">Store Directory</h1>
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
          {/* Search Bar */}
          <div className="mb-6">
            <form onSubmit={handleSearch} className="flex space-x-4 max-w-md">
              <Input
                type="text"
                placeholder="Search stores..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" disabled={loading}>
                {loading ? 'Searching...' : 'Search'}
              </Button>
            </form>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          {/* Stores Grid */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium text-gray-900">Browse Stores</h2>
              <span className="text-sm text-gray-500">
                {stores.length} store{stores.length !== 1 ? 's' : ''} found
              </span>
            </div>
            
            {loading ? (
              <div className="text-center py-8">
                <div className="text-lg text-gray-500">Loading stores...</div>
              </div>
            ) : stores.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-lg text-gray-500">No stores found</div>
                <p className="text-sm text-gray-400 mt-2">
                  {search ? 'Try a different search term' : 'No stores available'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stores.map((store) => (
                  <Card key={store.id} className="h-full">
                    <CardHeader>
                      <CardTitle className="text-lg">{store.name}</CardTitle>
                      <CardDescription>{store.address}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between">
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center">
                            <span className="text-2xl font-bold text-yellow-500">
                              {store.average_rating?.toFixed(2) || '0.00'}
                            </span>
                            <span className="text-sm text-gray-500 ml-1">
                              ★ ({store.total_ratings || 0} rating{store.total_ratings !== 1 ? 's' : ''})
                            </span>
                          </div>
                        </div>
                        
                        {/* User's Current Rating */}
                        {store.user_rating && (
                          <div className="text-sm text-green-600 font-medium mb-2">
                            Your rating: {store.user_rating}★
                          </div>
                        )}
                      </div>

                      {/* Rating Component */}
                      <div className="border-t pt-4">
                        <div className="text-sm font-medium text-gray-700 mb-2">
                          {store.user_rating ? 'Update your rating:' : 'Rate this store:'}
                        </div>
                        <RatingComponent
                          currentRating={store.user_rating}
                          onRate={(rating) => handleRateStore(store.id, rating)}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
