import React from 'react';
import { motion } from 'framer-motion';
import useProfile from '../hooks/useProfile';
import ProfileAvatar from '../components/profile/ProfileAvatar';
import ProfileForm from '../components/profile/ProfileForm';

const ProfilePage = () => {
    const {
        user,
        isEditing,
        setIsEditing,
        formData,
        handleChange,
        handleSubmit,
        loading,
        message
    } = useProfile();

    if (!user) return <div className="text-white text-center pt-40">Please log in.</div>;

    return (
        <div className="min-h-screen pt-28 px-4 pb-12 relative overflow-hidden">
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    <div className="md:col-span-1">
                        <ProfileAvatar user={user} />
                    </div>
                    <div className="md:col-span-2">
                        <ProfileForm
                            isEditing={isEditing}
                            setIsEditing={setIsEditing}
                            formData={formData}
                            handleChange={handleChange}
                            handleSubmit={handleSubmit}
                            loading={loading}
                            message={message}
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProfilePage;
