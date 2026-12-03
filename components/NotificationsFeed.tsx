import useCurrentUser from "@/hooks/useCurrentUser";
import useNotifications from "@/hooks/useNotifications";
import { useEffect } from "react";
import { BsTwitter } from "react-icons/bs";


const NotificationsFeed = () => {
    const { data: currentUser, mutate: mutateCurrentUser } = useCurrentUser();
    const { data: fetchedNotifications = [] } = useNotifications(currentUser?.id);

    useEffect(() => {
        mutateCurrentUser();
    }, [fetchedNotifications, 
        mutateCurrentUser]);

    if (fetchedNotifications.length === 0) {
        return (
            <div className="
            text-neutral-600
            py-6
            text-center 
            text-xl
            ">
                No notifications
            </div>
        )
    }
    return (
        <div className="flex flex-col">
            {fetchedNotifications.map((notification: Record<string, any>) => (
                <div 
                    key={notification.id} 
                    className="
                        flex
                        flex-row
                        items-center
                        gap-4
                        p-6
                        border-b-[1px]
                        border-neutral-800
                        hover:bg-neutral-900
                    ">
                    <BsTwitter color="white" size={32} />
                    <p className="text-white">
                        {notification.body}
                    </p>
                </div>
            ))}
        </div>
    )
}

export default NotificationsFeed;